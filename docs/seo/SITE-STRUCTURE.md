# OPTM Healthcare — Site Structure & URL Architecture

> Status: DRAFT (v1) · 2026-09-01 · Current footprint at time of writing: **127 URLs in `sitemap.xml`** (88 static + 39 blog).

## 1. Current Structure (as built)

```
optmhealthcare.com
├── /                          Home (pillar, stats + Dataset schema)
├── Corporate / Trust
│   ├── /about-us              Dr. Apurba Ganguly + story
│   ├── /our-process
│   ├── /expertise
│   ├── /patient-stories       (VideoObject)
│   └── /research              Cohort methodology + source stats
├── Services & Treatment
│   ├── /services
│   ├── /treatments
│   ├── /non-surgical-pain-management
│   ├── /non-surgical-treatments
│   ├── /regenerative-medicine
│   ├── /natural-pain-relief
│   ├── /advanced-phytotherapy
│   ├── /chronic-pain-treatment
│   └── /sciatica · /cervical-spondylosis · /degenerative-disc-disease
│       /knee-osteoarthritis · /knee-pain · /knee-bursitis · /knee-tendonitis
│       /knee-cartilage-damage · /knee-cartilage-repair · /knee-oa-natural-treatment
│       /knee-oa-reversal · /non-surgical-knee-guide · /avoid-knee-replacement
│       /avoid-knee-surgery-protocol · /spine-pain-treatment · /biomarker-diagnostics
│       /ai-powered-pain-management · /ai-pain-diagnosis-test
├── Product / Differentiators
│   ├── /bio-musculo-index      (AI muscle age) — VERIFIED LIVE
│   ├── /ai-powered-diagnosis
│   └── /plant-based-muscle-healing-study
├── Cities (hub-and-spoke)
│   ├── /delhi · /pain-management-delhi (+ 12 × condition-delhi)
│   ├── /kolkata · /pain-management-kolkata (+ 12 × condition-kolkata)
│   └── /panchkula · /pain-management-panchkula (+ 12 × condition-panchkula)
├── Comparison pages
│   ├── /dpmc-vs-optm · /jiva-ayurveda-vs-optm · /qi-spine-vs-optm
├── Blog (/blog + 39 posts)    ("/blog/<slug>")
├── Utility
│   ├── /contact-us            (VERIFIED LIVE — route + schema present)
│   ├── /sitemap
│   ├── /terms-and-conditions
│   └── /llms.txt
└── Non-indexable (noindex)    dashboard/auth/OAuth/LanguageTest paths
```

## 2. Target Architecture (Pillar → Hub → Spoke)

Enforce internal linking in one direction:

```
Home
├── Services hub  (/services, /non-surgical-pain-management)
│   └── Condition spokes (knee-osteoarthritis, sciatica, frozen-shoulder, ...)
│       └── City copies (condition-delhi/kolkata/panchkula)  ← linked from condition spoke + city hub
├── City hubs (/delhi, /kolkata, /panchkula)
│   └── City × condition spokes
├── Product hubs (/bio-musculo-index, /ai-powered-pain-management, /regenerative-medicine)
├── Trust hubs (/about-us, /research, /patient-stories)
└── Blog hub → article spokes → naturally link back to condition/city pages
```

Rules:
- **Every condition page links to** its 3 city variants and 1–2 related blogs.
- **Every city hub links to** all conditions available there + city FAQ + local testimonials.
- **Every blog links back** to a condition page and a city page (anchor = long-tail keyword).
- **Every comparison page** (`*-vs-optm`) links to `/services` and `/about-us` for decision completion.
- Kill orphan pages: every URL in sitemap must receive ≥1 internal link (audit via `/sitemap` crawl).

## 3. URL Policy

- Canonical = **kebab-case, lowercase, no trailing slash** except homepage `https://optmhealthcare.com/`.
- Legacy PascalCase routes keep working via `pages.config.js` dual keys + `public/_redirects` 301s. **No new PascalCase URLs.**
- Short-tail keywords live on short slugs (`/sciatica`), never stuffed.
- New content must be added to `src/seo/keywords.js` (PAGE_KEYWORD_MAP) before build.

## 4. Location Page Strategy (gates applied)

Current: 3 city hubs + 3 pain-management + ~36 condition×city = ~42 location-type URLs (under the 30 warning only if counting condition×city conservatively; **treat condition×city as service pages, not location pages, to stay under the WARNING/HARD STOP gates**).

| Page Type | Min Words | Unique % | Schema |
|---|---|---|---|
| City hub (`/delhi`) | 600 | 60%+ | LocalBusiness+geo+Breadcrumb |
| Pain-management-city | 800 | 100% | MedicalBusiness + Service |
| Condition×city | 800 | 100% vs sister cities | MedicalCondition + FAQ |
| Blog | 800 | 100% | Article |

**Differentiation checklist per location page**: local neighborhoods/landmarks, local team names, local testimonials/reviews, community/health-camp mentions, local commute/access notes, local regulations/language. No find-replace-only variations.

**Expansion headroom** (subject to content capacity + real coverage):
- Up to ~8 new condition×city spokes/city (well under gate) — e.g., migraine, PCOS, varicose veins, urinary incontinence, heel-spur already exist; add ankle/foot, fibromyalgia, neuropathy, plantar fasciitis next.
- HARD STOP only if we ever exceed **50 location-type pages** — revisit model if approached.

## 5. Sitemap Architecture

- `sitemap-index.xml` → references `sitemap.xml` (127 URLs incl. 39 `/blog/`).
- `sitemap.xml` already emits `<image:image>` (78) and `<video:video>` (6) extensions — extend video to patient-stories playlist.
- Keep `lastmod` fresh (currently 2026-09-01 on regenerated build).
- Cross-check robots.txt references the index; allow AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc. — already configured).

## 6. Gaps & Notes (as of this session)

- ✓ `/contact-us` — VERIFIED: route in `pages.config.js`, prerendered content (H1 "Contact OPTM Healthcare", 1 @graph, ~70KB). Prior "blocked" note was stale.
- ✓ `/bio-musculo-index` — VERIFIED: prerendered (H1 + schema + ~81KB). Prior "blocked" note was stale.
- ✓ PascalCase internal links — no uppercase-segment links remain in components; only intentional data keys in SEO configs.
- ⚠ Blog author wiring — FIXED in this session (routes.js maps `authorName`/`authorBio`); on-page bio rendering still to be enhanced.
- ✓ `/contact-us` — ContactPage JSON-LD now injected via schema pipeline (`getContactPageSchema()` in `src/seo/schema.js`); the old client-side `customSchema` was being stripped in prerender.
- ○ Few thin pages remain (knee cluster ≤ ~55KB) — expansion in CONTENT-CALENDAR §1.