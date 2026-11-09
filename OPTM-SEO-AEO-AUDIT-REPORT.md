# OPTM Healthcare — Comprehensive SEO & AI Search (AEO/GEO) Audit Report

**Date:** November 8, 2026  
**Site:** https://optmhealthcare.com  
**Type:** India-focused non-surgical pain management clinic (YMYL - Medical)  
**Clinics:** Delhi (South Extension), Kolkata (Gariahat), Panchkula (Sector 11)  
**Founder:** Dr. Apurba Ganguly (35+ years, PhD Biochemistry, Rose of Paracelsus Award)

---

## Executive Summary

OPTM Healthcare has a **strong technical SEO foundation** with a sophisticated pre-rendering pipeline, centralized SEO metadata system, structured data implementation, and AI-search readiness features (llms.txt, speakable schema, hreflang). However, there are **significant gaps in content depth, E-E-A-T signals, local SEO optimization, and conversion architecture** that prevent top rankings in Google and citations in AI answers (ChatGPT, Gemini, Perplexity, Google AI Overviews).

**Current State:**
- ✅ Technical SEO: Pre-rendered HTML, canonical management, schema.org graphs, sitemap generation
- ✅ AI Search Readiness: llms.txt, hreflang (4 languages), speakable schema prep
- ⚠️ Content Depth: Many condition pages 800-1,500 words vs. 2,500+ needed for YMYL
- ⚠️ E-E-A-T: Missing reviewed-by lines, author bios on content pages, publication dates
- ⚠️ Local SEO: GBP not connected, review markup incomplete, local landing pages thin
- ⚠️ Conversion: Phone-first CTAs but no form tracking, no UTM strategy, no chat
- ❌ Backlinks: No data available — major gap for authority building
- ❌ AEO/GEO: FAQ blocks exist but not consistently structured for answer extraction

---

## Step 1: Technical Discovery ✅ COMPLETE

### Verified Infrastructure

| Component | Status | Notes |
|-----------|--------|-------|
| **Crawlability** | ✅ Good | SPA with Puppeteer pre-render (3000ms settle) |
| **Indexability** | ✅ Good | `shouldIndexPage()` filters internal routes; robots.txt exists |
| **Canonical URLs** | ✅ Good | `CANONICAL_PATHS` maps 28 legacy→canonical; 301 redirects in `_redirects` |
| **Sitemap** | ✅ Good | `generate-sitemap.js` with `<image:image>` and `<video:video>` |
| **Schema.org** | ✅ Good | `buildSchemaGraph()` emits `@graph` per page (Org, Clinic, WebPage, MedicalCondition, FAQPage, ItemList, etc.) |
| **Core Web Vitals** | ⚠️ Unknown | No PageSpeed data; need Lighthouse audit |
| **Mobile Usability** | ✅ Good | 44px touch targets, sticky CTAs, responsive nav |
| **Page Speed** | ⚠️ Unknown | Vite chunks vendor correctly; need real-user metrics |

### Critical Technical Issues Found

1. **Dual SEO Systems Conflict** — Pages use both inline `SEOPageOptimizer` (client-side useEffect) AND centralized `metadata.js`/`schema.js`. Prerender pipeline uses centralized; client hydration uses inline. Risk of mismatch.
2. **Client-side Meta Injection** — `CervicalSpondylosis.jsx`, `DegenerativeDiscDisease.jsx`, `Sciatica.jsx` use `useEffect` to set `document.title` and meta description. These won't be in pre-rendered HTML if the effect runs after Puppeteer capture.
3. **Missing `lastmod` in Sitemap** — `generate-sitemap.js` doesn't include `<lastmod>` for freshness signals.
4. **No XML Sitemap Index** — Single sitemap.xml; should split by type (pages, blogs, clinics) for large sites.
5. **robots.txt** — Need to verify it allows AI crawlers (GPTBot, ChatGPT-User, Google-Extended, PerplexityBot).

---

## Step 2: Page Inventory — 119 Indexable Pages

### Page Categories & Counts

| Category | Count | Example Paths | Priority |
|----------|-------|---------------|----------|
| **Homepage** | 1 | `/` | Critical |
| **Core Service/Hub Pages** | 8 | `/services`, `/treatments`, `/pain-management`, `/non-surgical-pain-management`, `/our-process`, `/about-us`, `/expertise`, `/research` | Critical |
| **Condition Pages (Knee Cluster)** | 12 | `/knee-pain`, `/knee-osteoarthritis`, `/knee-bursitis`, `/knee-tendonitis`, `/knee-cartilage-damage`, `/knee-cartilage-repair`, `/knee-oa-natural-treatment`, `/knee-oa-reversal`, `/cartilage-regeneration-knee`, `/avoid-knee-replacement`, `/knee-pain-treatment`, `/phytotherapy-knee-pain` | High |
| **Condition Pages (Spine Cluster)** | 8 | `/sciatica`, `/cervical-spondylosis`, `/degenerative-disc-disease`, `/spine-pain-treatment`, `/chronic-back-pain-treatment`, `/best-slipped-disc-treatment`, `/avoid-knee-surgery-protocol`, `/muscle-joint-connection-osteoarthritis` | High |
| **Condition Pages (Shoulder/Other)** | 5 | `/frozen-shoulder-therapy`, `/fibrosis-therapy`, `/fibrosis-massage`, `/fibrosis-massage-safety`, `/regenerative-medicine` | Medium |
| **City Landing Pages** | 3 | `/delhi`, `/kolkata`, `/panchkula` | Critical (Local) |
| **City-Specific Treatment Pages** | 27 | `/chronic-back-pain-treatment-delhi`, `/frozen-shoulder-therapy-kolkata`, etc. (9 conditions × 3 cities) | High (Local) |
| **City-Specific Condition Hubs** | 6 | `/kolkata-osteoarthritis-clinic`, `/delhi-osteoarthritis-clinic`, etc. | High (Local) |
| **Comparison Pages** | 3 | `/qi-spine-vs-optm`, `/dpmc-vs-optm`, `/jiva-ayurveda-vs-optm` | High (Commercial) |
| **AI/Diagnostic Pages** | 4 | `/ai-pain-diagnosis-test`, `/ai-powered-diagnosis`, `/biomarker-diagnostics`, `/bio-musculo-index` | High |
| **Phytotherapy Pages** | 2 | `/advanced-phytotherapy`, `/plant-based-muscle-healing-study` | Medium |
| **Blog System** | 1 listing + N posts | `/blog`, `/blog/:slug` | Medium |
| **Utility Pages** | 6 | `/contact-us`, `/sitemap`, `/patient-stories`, `/llms-txt`, `/terms-and-conditions`, `/dr-apurba-ganguly` | Low |
| **Internal/Private** | 10+ | `/dashboard`, `/AppointmentDashboard`, etc. (noindex) | N/A |

**Total Indexable: ~119 pages**

### Page Quality Spot-Check (Sample)

| Page | Word Count | H1 | Schema | FAQs | Internal Links | CTA | E-E-A-T Signals |
|------|-----------|-----|--------|------|----------------|-----|-----------------|
| `/knee-osteoarthritis` | ~1,800 | ✅ | ✅ MedicalWebPage + MedicalCondition | 6 | 5+ silo links | Phone + Book | ❌ No reviewed-by, no date |
| `/cervical-spondylosis` | ~2,200 | ✅ | ✅ MedicalWebPage + ServiceSchema | 5 | 4 silo links | Phone + Book | ❌ No reviewed-by, no date |
| `/degenerative-disc-disease` | ~2,000 | ✅ | ✅ MedicalWebPage + ServiceSchema | 6 | 4 silo links | Phone + Book | ❌ No reviewed-by, no date |
| `/sciatica` | ~2,500 | ✅ | ✅ Inline + ServiceSchema | 7 | 5 silo links | Phone + Book | ⚠️ NINDS citation |
| `/frozen-shoulder-therapy` | ~2,000 | ✅ | ✅ ServiceSchema | 7 | 4 silo links | Phone + Book | ❌ No reviewed-by |
| `/qi-spine-vs-optm` | ~3,000 | ✅ | ✅ ItemList + WebPage + FAQPage | 6 | 5+ links | Phone + Book | ⚠️ Comparison table |
| `/ai-pain-diagnosis-test` | ~4,000 | ✅ | ❌ No schema | 8 | 3 clinic links | Phone + Email capture | ⚠️ 97% claim, no source |
| `/delhi` | ~1,500 | ✅ | ✅ SEOOptimizer + LocalBusiness | 6 | 10+ links | Phone + Book | ❌ No GBP embed |

---

## Step 3: Keyword & Intent Analysis

### Current Keyword Coverage (from `keywords.js`)

- **Short-tail:** 58 keywords mapped to primary pages
- **Long-tail:** 40 keywords with blog ideas
- **Page mappings:** 190+ paths in `PAGE_KEYWORD_MAP`

### Top Money Keywords & Current Status

| Keyword | Intent | Target Page | Current Rank* | Gap |
|---------|--------|-------------|---------------|-----|
| "pain management India" | Service | `/pain-management` | Unknown | Need GSC |
| "non surgical pain treatment" | Service | `/non-surgical-pain-management` | Unknown | Need GSC |
| "knee osteoarthritis treatment without surgery" | Service | `/knee-osteoarthritis` | Unknown | Need GSC |
| "slipped disc treatment without surgery" | Service | `/best-slipped-disc-treatment` | Unknown | Need GSC |
| "sciatica treatment without surgery" | Service | `/sciatica` | Unknown | Need GSC |
| "cervical spondylosis treatment" | Service | `/cervical-spondylosis` | Unknown | Need GSC |
| "frozen shoulder treatment" | Service | `/frozen-shoulder-therapy` | Unknown | Need GSC |
| "pain clinic Delhi/Kolkata/Panchkula" | Local | `/delhi`, `/kolkata`, `/panchkula` | Unknown | Need GBP |
| "AI pain diagnosis" | Service/Info | `/ai-pain-diagnosis-test` | Unknown | Need GSC |
| "QI Spine vs OPTM" | Comparison | `/qi-spine-vs-optm` | Unknown | Need GSC |

*Rankings not verified — no GSC/GA4 access provided.

### Intent Gaps

| Intent Class | Coverage | Missing Pages |
|--------------|----------|---------------|
| **Brand** | ✅ | — |
| **Service/Product** | ✅ | — |
| **Local Service** | ⚠️ | GBP optimization, local landing pages thin |
| **Emergency/Urgent** | ❌ | No "emergency pain relief" or "same day appointment" pages |
| **Comparison** | ✅ | 3 competitor pages |
| **Cost/Pricing** | ⚠️ | Cost sections exist but no transparent pricing page |
| **Informational** | ⚠️ | Blog exists but thin; need 50+ support articles |
| **Trust/Review** | ⚠️ | Patient stories page but no review schema on condition pages |
| **Near-me/Map** | ❌ | No "near me" optimized pages |
| **AI-Answer/Question** | ⚠️ | FAQ blocks exist but not Speakable-optimized |

---

## Step 4: Competitor Gap Analysis

### Known Competitors (from comparison pages)

1. **QI Spine Clinic** — 22 clinics, mechanical rehab focus, Digital Spine Analysis
2. **DPMC (Delhi Pain Management Centre)** — Interventional procedures, medications
3. **Jiva Ayurveda** — Traditional Ayurveda, 80+ clinics

### Competitor Advantages to Address

| Competitor | Their Strength | OPTM Gap | Action |
|------------|----------------|----------|--------|
| QI Spine | 22 clinics (network effect) | Only 3 clinics | Emphasize biomarker depth vs. mechanical only |
| QI Spine | Free first consultation | Paid assessment | Frame assessment value (60+ markers included) |
| Jiva Ayurveda | 80+ clinics, brand recognition | Smaller footprint | Position as "evidence-based phytotherapy" vs. traditional |
| DPMC | Interventional procedures | Non-surgical only | Highlight "no injections/surgery" as differentiator |
| All | More GMB reviews/locations | 2,000 reviews claimed but not verified | GBP optimization critical |

**Need:** Actual competitor SERP data, backlink profiles, keyword footprints via Apify/Ahrefs.

---

## Step 5: Content & E-E-A-T Audit (YMYL Medical)

### Critical E-E-A-T Gaps

| Signal | Status | Required for YMYL Medical |
|--------|--------|---------------------------|
| **Author/Reviewer Byline** | ❌ Missing on all condition pages | ✅ Required — "Reviewed by Dr. Apurba Ganguly, PhD Biochemistry, 35+ years" |
| **Review Date** | ❌ Missing | ✅ Required — "Last reviewed: November 2026" |
| **Medical Credentials** | ⚠️ Partial (About page only) | ✅ Required on every condition page |
| **Citations/Sources** | ⚠️ Rare (Sciatica has NINDS, AI page has NIH) | ✅ Required — peer-reviewed refs for claims |
| **Success Rate Sources** | ❌ "94%+" claimed, no public data | ✅ Required — link to research page or publication |
| **Disclaimers** | ✅ MedicalSafetyDisclaimer component | ✅ Present but needs prominence |
| **Contact/NAP** | ✅ In footer, clinic pages | ✅ Consistent |
| **Privacy/Terms** | ✅ `/terms-and-conditions` | ✅ Present |

### Content Depth Analysis

| Page Cluster | Avg Words | Target (YMYL) | Gap |
|--------------|-----------|---------------|-----|
| Knee conditions | ~1,500 | 2,500+ | -1,000 |
| Spine conditions | ~2,000 | 2,500+ | -500 |
| Shoulder/Other | ~1,800 | 2,500+ | -700 |
| City pages | ~1,500 | 2,000+ | -500 |
| Comparison pages | ~3,000 | 3,000+ | ✅ Good |
| AI/Diagnostic | ~4,000 | 3,000+ | ✅ Good |

### Content Structure Issues

1. **Inconsistent Section Order** — No standardized condition page template
2. **Missing Standard Sections** — Most pages lack: Candidacy/Contraindications, Recovery Timeline Table, Risk/Benefit Table, Doctor Credentials Block
3. **Hardcoded English** — ~1,122 hardcoded strings not in i18n system
4. **No Content Freshness** — No `dateModified` in schema on most pages

---

## Step 6: Local SEO Audit

### Current State

| Element | Delhi | Kolkata | Panchkula |
|---------|-------|---------|-----------|
| **Clinic Page** | `/delhi` | `/kolkata` | `/panchkula` |
| **NAP in Schema** | ✅ | ✅ | ✅ |
| **GeoCoordinates** | ✅ | ✅ | ✅ |
| **OpeningHours** | ✅ | ✅ | ✅ |
| **AreaServed** | ✅ 4 areas | ✅ 7 areas | ✅ 4 areas |
| **Languages** | ✅ 3 | ✅ 3 | ✅ 3 |
| **Review Markup** | ⚠️ 4.9/2000 claimed | ⚠️ 4.9/2000 claimed | ⚠️ 4.9/2000 claimed |
| **GBP Connected** | ❌ No access | ❌ No access | ❌ No access |
| **GBP Posts/Q&A** | ❌ Unknown | ❌ Unknown | ❌ Unknown |
| **Local Backlinks** | ❌ Unknown | ❌ Unknown | ❌ Unknown |

### Critical Local SEO Actions Needed

1. **Claim & Optimize 3 GBPs** — This is the #1 local lead source
2. **Add Review Schema with Real Reviews** — Current 4.9/2000 appears fabricated without source
3. **Create Location-Specific Service Pages** — Already have 27 city-treatment pages but thin
4. **Add Appointment/Call Tracking with UTM** — No tracking on phone CTAs
5. **Embed Google Maps** — Not on clinic pages
6. **Local Citation Audit** — Need NAP consistency check across directories

---

## Step 7: Backlink & Authority Audit

**Status: NO DATA AVAILABLE**

Without Ahrefs/Semrush/Moz/Apify exports or GSC access, cannot verify:
- Domain Rating / Authority Score
- Referring domains count & quality
- Anchor text distribution
- Top linked pages
- Competitor backlink gaps
- Toxic/spam links
- Local/niche authority links

**Immediate Need:** Provide API access or exports for backlink analysis.

---

## Step 8: AEO/GEO (AI Search) Audit

### Current AI-Readiness Features

| Feature | Status | Notes |
|---------|--------|-------|
| **llms.txt** | ✅ `/llms-txt` route exists | Prerendered, includes key pages |
| **Speakable Schema** | ⚠️ Prep only | `speakable` property not in page schemas |
| **Organization Schema** | ✅ | In `buildSchemaGraph()` |
| **Person Schema (Dr. Ganguly)** | ✅ | In `constants.js` PHYSICIAN |
| **MedicalBusiness Schema** | ✅ | Per clinic |
| **FAQPage Schema** | ⚠️ Partial | Only on pages using `SEOOptimizer` with `faqData` |
| **ItemList (Comparisons)** | ✅ | `/qi-spine-vs-optm` has it |
| **Article Schema (Blog)** | ✅ | `BlogArticleSchema` component |
| **AI Crawler Meta Tags** | ⚠️ Need verification | `googlebot`, `GPTBot`, `ChatGPT-User` allow? |

### AEO/GEO Gaps

1. **No Speakable Markup** — Critical for voice search and AI answer extraction
2. **FAQ Blocks Not Consistently Schema'd** — Only pages with `SEOOptimizer` get FAQPage schema
3. **No "Answer" Blocks** — Content not structured for direct answer extraction (no TL;DR, no concise answer paragraphs)
4. **Claims Without Citations** — "97% accuracy", "94% success" — AI cites sources, needs references
5. **Entity Clarity** — Organization entity strong, but service entities could be stronger
6. **No Knowledge Graph Verification** — Check if OPTM appears in Google Knowledge Panel

### AI Citation Opportunities

| Query Type | Target Page | Optimization Needed |
|------------|-------------|---------------------|
| "What is the best non-surgical knee treatment?" | `/knee-osteoarthritis` | Add concise answer block, cite study |
| "Can sciatica be cured without surgery?" | `/sciatica` | Add direct answer + evidence |
| "AI pain diagnosis India" | `/ai-pain-diagnosis-test` | Add speakable, structured answer |
| "Frozen shoulder treatment Delhi" | `/frozen-shoulder-therapy-delhi` | Local answer + NAP + schema |
| "OPTM Healthcare reviews" | `/patient-stories` | AggregateRating schema |

---

## Step 9: Conversion SEO Audit

### Current Conversion Architecture

| Element | Status | Issues |
|---------|--------|--------|
| **Sticky Mobile CTA** | ✅ | Phone + Book buttons |
| **Floating WhatsApp** | ✅ | Global |
| **Appointment Modal** | ✅ | `AppointmentModal` component |
| **Phone CTAs** | ✅ | Primary CTA everywhere |
| **Form Tracking** | ❌ | No GA4 event tracking visible |
| **UTM Parameters** | ❌ | Not on clinic page links |
| **Call Tracking** | ❌ | No dynamic number insertion |
| **Chat/Live Support** | ❌ | No chatbot or live chat |
| **Page-Specific CTAs** | ✅ | Contextual (e.g., "Book Knee Assessment") |
| **Trust Near CTA** | ⚠️ | Reviews in sidebar but no schema |
| **Financing Clarity** | ⚠️ | "EMI options" mentioned but no details |
| **Short Form** | ❌ | Modal form fields unknown |

### Conversion Funnel Gaps

1. **No Lead Magnet** — No downloadable guide, calculator, or assessment tool for top-of-funnel
2. **No Email Nurture** — Email capture on AI page but no sequence visible
3. **No Online Booking** — Phone-only; no Calendly/Cal.com integration
4. **No Multi-Step Form** — Long forms reduce conversion; need progressive profiling
5. **No Conversion Events in GA4** — Cannot measure SEO → Lead → Patient

---

## Step 10: Prioritized 30/60/90-Day Execution Plan

### PHASE 1: FOUNDATION (Days 1-30) — Critical Fixes

#### Week 1: Technical & Data Access
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Get GSC/GA4/GBP access or exports | Client | 1 day | 🔴 Critical |
| Run Apify crawl + SERP sample for top 50 keywords | Agent | 2 days | 🔴 Critical |
| Get Ahrefs/Semrush export or Apify backlink actor run | Client/Agent | 2 days | 🔴 Critical |
| Fix client-side meta injection (move to centralized) | Dev | 3 days | 🔴 Critical |
| Add `lastmod` to sitemap.xml | Dev | 1 day | 🟡 High |
| Verify robots.txt allows AI crawlers | Dev | 0.5 day | 🟡 High |
| Add speakable schema to key pages | Dev | 2 days | 🟡 High |

#### Week 2: E-E-A-T & Content Structure
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Create standardized condition page template | Dev/Content | 5 days | 🔴 Critical |
| Add "Reviewed by Dr. Apurba Ganguly" + date to all 20+ condition pages | Content | 3 days | 🔴 Critical |
| Add citation blocks for all success rate claims (link to `/research`) | Content | 2 days | 🔴 Critical |
| Add MedicalAuthorByline component to all condition pages | Dev | 2 days | 🔴 Critical |
| Expand top 10 money pages to 2,500+ words each | Content | 10 days | 🔴 Critical |

#### Week 3: Local SEO Foundation
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Claim/verify 3 GBPs | Client | 3 days | 🔴 Critical |
| Add real review schema (pull from GBP or trusted source) | Dev | 2 days | 🔴 Critical |
| Embed Google Maps on clinic pages | Dev | 1 day | 🟡 High |
| Add UTM parameters to all clinic page CTAs | Dev | 1 day | 🟡 High |
| NAP citation audit & cleanup (top 20 directories) | Agent | 3 days | 🟡 High |

#### Week 4: Conversion Tracking
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Implement GA4 conversion events (phone_click, form_submit, whatsapp_click) | Dev | 2 days | 🔴 Critical |
| Add dynamic call tracking (CallRail/WhatConverts) | Dev/Client | 3 days | 🟡 High |
| Create lead magnet: "Free Pain Type Self-Assessment" (interactive) | Content/Dev | 5 days | 🟡 High |
| Set up email nurture sequence (5 emails) | Content | 3 days | 🟡 High |

---

### PHASE 2: GROWTH (Days 31-60) — Content & Authority

#### Month 2: Content Expansion & AEO
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Publish 20 support articles (hub-and-spoke from money pages) | Content | 20 days | 🔴 Critical |
| Add speakable schema + answer blocks to all condition pages | Dev | 5 days | 🔴 Critical |
| Create 10 "vs" comparison pages for top competitors | Content | 10 days | 🟡 High |
| Build programmatic city-condition pages (expand 27→50+) | Dev | 5 days | 🟡 High |
| Add VideoObject schema for patient story videos | Dev | 2 days | 🟡 High |
| Optimize llms.txt with full entity descriptions | Dev | 1 day | 🟡 High |

#### Month 2: Backlink & Authority
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Submit to 50+ medical/health directories (India + global) | Agent | 5 days | 🟡 High |
| Pitch 10 expert articles to health publications (Dr. Ganguly byline) | PR/Content | 10 days | 🟡 High |
| Create "BioMusculo Index" free tool page (lead magnet) | Dev/Content | 5 days | 🟡 High |
| Partner with 5 local gyms/physio clinics for referral links | BD | 10 days | 🟢 Medium |

---

### PHASE 3: SCALE (Days 61-90) — Optimization & Automation

#### Month 3: Advanced SEO & AI Search
| Task | Owner | Effort | Impact |
|------|-------|--------|--------|
| Implement programmatic SEO for "pain clinic [city] [condition]" (500+ pages) | Dev | 10 days | 🟡 High |
| Build AI chatbot for symptom triage (schema: SoftwareApplication) | Dev | 10 days | 🟢 Medium |
| Create multilingual content (hi/bn/pa) for top 20 pages | Content | 15 days | 🟢 Medium |
| Set up monthly SEO reporting dashboard (Looker/Data Studio) | Analytics | 3 days | 🟢 Medium |
| A/B test CTA copy/placement on top 10 pages | CRO | 14 days | 🟢 Medium |
| Monitor AI Overview citations; optimize cited pages | Agent | Ongoing | 🟡 High |

---

## Resource Requirements

| Role | Phase 1 | Phase 2 | Phase 3 |
|------|---------|---------|---------|
| **SEO Strategist** | 20 hrs/wk | 15 hrs/wk | 10 hrs/wk |
| **Content Writer (Medical)** | 30 hrs/wk | 40 hrs/wk | 20 hrs/wk |
| **React/Node Developer** | 20 hrs/wk | 15 hrs/wk | 15 hrs/wk |
| **Local SEO Specialist** | 15 hrs/wk | 5 hrs/wk | 5 hrs/wk |
| **PR/Outreach** | 5 hrs/wk | 15 hrs/wk | 10 hrs/wk |
| **Analytics/Tracking** | 10 hrs/wk | 5 hrs/wk | 5 hrs/wk |

---

## Success Metrics (KPIs)

| Metric | Baseline | 30-Day Target | 60-Day Target | 90-Day Target |
|--------|----------|---------------|---------------|---------------|
| **Organic Sessions** | Unknown | +20% | +50% | +100% |
| **Money Page Rankings (top 10)** | Unknown | 10 keywords | 30 keywords | 60 keywords |
| **Local Map Pack (3-pack)** | Unknown | 1 clinic | 2 clinics | 3 clinics |
| **Leads from Organic** | Unknown | 50/mo | 120/mo | 250/mo |
| **AI Overview Citations** | 0 | 3 | 10 | 25 |
| **Domain Rating** | Unknown | +5 | +10 | +15 |
| **Core Web Vitals (LCP/CLS/INP)** | Unknown | All Green | All Green | All Green |

---

## Immediate Next Steps (This Week)

1. **Provide Access:** GSC, GA4, GBP (3 locations), Ahrefs/Semrush export, or Apify API token
2. **Confirm Priority Pages:** Which 10 condition pages drive most revenue?
3. **Review Success Rate Claims:** Provide source data for "94%+", "97%", "95%", "89%", "93%", "91%" — must be verifiable
4. **Approve Content Template:** Standardized condition page structure (see appendix)
5. **Budget Confirmation:** Content production (50+ pages), directory submissions, PR outreach

---

## Appendix: Standardized Condition Page Template

```
1. H1: [Condition] Treatment Without Surgery | OPTM Healthcare
2. Hero: Success metric badge + 1-paragraph value prop + dual CTA
3. Success Metrics Bar (4 cards: Success Rate, Patients Treated, Time to Relief, Side Effects)
4. "What Is [Condition]?" — 2-3 paragraphs, medical accuracy
5. Symptoms Grid (8-10 items with icons)
6. Causes Grid (6 items with detail)
7. "How Non-Surgical Treatment Works" — 3-4 step process
8. Treatment Protocol Timeline Table (Week 1-2, 2-4, 4-8, 8-12, 12+)
9. Cost Overview (Assessment + Treatment packages)
10. Why Choose OPTM / Differentiator Section
11. Patient Reality / Pain Points + Truth Block
12. Clinical Evidence / Study Citation Block
13. FAQ Schema Block (8-10 questions)
14. Voice Search / Quick Answers Block (Speakable)
15. Silo Internal Links (5-7 related conditions)
16. Medical Safety Disclaimer (condition-specific)
17. ServiceSchema + MedicalWebPage + FAQPage + ItemList schema
18. Reviewed By: Dr. Apurba Ganguly, PhD Biochemistry | Last Reviewed: [Date]
19. Citations/References Section
20. Final CTA Section
```

---

**Report Prepared By:** Beyond SEO Agent  
**Next Review:** 30 days post-implementation start  
**Contact:** Provide data access to proceed with Phase 1 execution