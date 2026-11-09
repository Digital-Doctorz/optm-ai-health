# OPTM Healthcare - SEO & Prerender Project Summary

## Goal
- Fix all SEO issues across the OPTM Healthcare SPA: technical SEO, on-page/elements, schema, content gaps, routing, internal links, and AEO/GEO readiness.

## Constraints & Preferences
- All SEO metadata must exist in prerendered static HTML, not just client-side JS
- Changes go through the existing prerender pipeline (routes.js → prerender-helpers.js → schema.js → generate-sitemap.js)
- Must preserve existing URL structure; only fix content/metadata/schema
- No inventing data; label estimates when data is unavailable
- Apify-first: use Apify MCP/actors for SERP, crawl, local, and backlink data; only ask for APIFY_API_TOKEN
- Never recommend spam backlinks or keyword stuffing
- Conversion, local SEO, and AEO/GEO are in scope

## Progress
### Done
- **Fixed llms.txt** — rewrote with kebab-case canonical URLs, correct founding year (1999), correct phone numbers, expanded pages (knee-bursitis, knee-tendonitis, etc.), FAQ section, key statistics with sources
- **Fixed LlmsTxt.jsx** — updated pre block + sr-only block to match corrected llms.txt content
- **Fixed 12 PascalCase `@id`/`url` fields** in StaticGEOSchema.jsx (KneeOsteoarthritis→knee-osteoarthritis, Sciatica→sciatica, CervicalSpondylosis→cervical-spondylosis, DegenerativeDiscDisease→degenerative-disc-disease, AIPoweredDiagnosis→ai-powered-diagnosis, BioMusculoIndex→bio-musculo-index)
- **Fixed `@id`/`url` in AIPoweredDiagnosis.jsx** and **OurProcess.jsx** schema (PascalCase→kebab-case)
- **Fixed seoConfig.js**: `url` for founder → `/about-us`
- **Fixed SEOHelpers.jsx** demo sitemap: /Services→/services, /OurProcess→/our-process, /Expertise→/expertise
- **Added homepage Dataset schema** with 6 cited statistics (PropertyValue) for AI/LLM extractability — covers patients treated, surgery avoidance rate, success rate, biomarker count, founder experience, satisfaction rate
- **Added source citations** to homepage stat cards — visible "n=1,000+ cohort (2019-2024)", "Since 1999", "Dr. Apurba Ganguly" labels beneath each stat
- **Updated sr-only block** on homepage with full stat context including cited numbers
- Removed duplicate H1 shell block from `index.html` and MedicallyReviewedBy usage from FibrosisTherapy.jsx, KneeOsteoarthritis.jsx, SpinePainTreatment.jsx
- Updated `sanitizeStaticHtml` to strip leftover `<noscript><main>...</main></noscript>` and stray shell H1
- Increased prerender settle time 500ms → 3000ms, re-enabled fonts during prerender, added content-validation logging
- Created `src/seo/faq-data.js` with centralized FAQ data for 70+ routes and `getFaqsForPath()` helper
- Wired FAQ data into `routes.js`: `getAllStaticRoutes()` now attaches `pageData.faqs` from faq-data.js via `getFaqsForPath(path)`
- Added per-route pageData overrides (`PER_ROUTE_PAGE_DATA`) for video and custom FAQ content
- Removed client-side FAQ schema injections from multiple pages, replaced with centralized faq-data.js
- Added missing faq-data entries: /BioMusculoIndex, /avoid-knee-replacement, /spine-pain-treatment
- Added VideoObject schema for `/`, `/patient-stories`, `/patientstories` via `PER_ROUTE_PAGE_DATA`
- Updated `generate-sitemap.js` to emit `<image:image>` for blog posts and `<video:video>` for video-embed pages
- Fixed duplicate `/research` entry in faq-data.js
- Deleted unused `src/components/MedicallyReviewedBy.jsx`
- Fixed `getBlogRoutes()` to include `pageData.faqs` from blog-posts.json
- Fixed `getWebPageSchema()` to use `STATIC_TITLES[p]` / `STATIC_DESCRIPTIONS[p]` fallback chain
- Fixed `prerender.js` file-save path to use `toCanonicalPath(routePath)` — aligns prerender files with sitemap URLs
- Added missing `STATIC_TITLES` entries for `/avoid-knee-surgery-protocol` and `/terms-and-conditions`
- Fixed `getSitemapRoutes()` to deduplicate by canonical URL; full build: 112 pages, 0 failures
- Updated Kolkata SEO: CLINICS.kolkata.areaServed → Gariahat; STATIC_TITLES/STATIC_DESCRIPTIONS/KEYWORDS_BY_PATH for `/kolkata` → Gariahat focus
- Updated three schema components (LocalBusinessSchema, MedicalBusinessSchema, EnhancedLocalBusinessSchema) — Kolkata areaServed to Ballygunge/Dhakuria/Tollygunge
- Fixed `Kolkata.jsx` and `kolkata-osteoarthritis-clinic.jsx`: H1, address, phone, FAQ all to Gariahat clinic
- Added 25 missing frozenShoulder translation keys to `src/components/lib/translations.jsx`
- Fixed duplicate `LocalBusinessSchema` on pain-management-panchkula.jsx and pain-management-kolkata.jsx — both rendered ALL 3 city schemas + their own EnhancedLocalBusinessSchema; removed the duplicate import/usage
- Fixed PascalCase `/AboutUs` links → `/about-us` in Layout.jsx (3 nav links), MedicalBusinessSchema.jsx, AboutUs.jsx, LlmsTxt.jsx, sitemap.jsx
- Fixed city routing bugs in Layout.jsx: default (Delhi) rheumatoid route pointed to `/rheumatoid-arthritis-relief-kolkata` → fixed to `-delhi`; sciatica route pointed to `/Sciatica` → fixed to `/sciatica`
- Fixed missing H1 on `/expertise` and `/our-process` — changed existing `<h2>` to `<h1>` in Expertise.jsx and OurProcess.jsx
- Added FAQPage schema entry for `/knee-joint-degeneration-therapy-panchkula` in faq-data.js
- **Fix blog prerender (all 35 blog pages)**: `BlogPost.list()` now builds local data first and races the Base44 API call with a 1-second timeout. Previously, the API call could hang during prerender, causing all blog pages to render as empty loading spinners. Now local JSON data is available immediately. All 35 blog pages render with 150-254KB of static content.
- **Added orphan location page links**: Added `/delhi`, `/kolkata`, `/panchkula` city hub links to nav bar dropdown, mobile menu, and footer in Layout.jsx. These pages previously had no nav/footer links pointing to them.
- **Fixed truncated blog titles**: `src/seo/metadata.js` — increased MAX_TITLE 60→65, changed truncation logic to preserve `— OPTM Healthcare` suffix intact instead of slicing mid-suffix.
- **Fixed H1 merged words across 15 pages**: Added `{' '}` space before/after `<br />` tags in H1 headings to prevent adjacent text nodes from concatenating (e.g., "BursitisTreated" → "Bursitis Treated"). Fixed: cartilage-regeneration-knee, frozen-shoulder-therapy-panchkula, knee-bursitis, knee-cartilage-damage, knee-oa-natural-treatment, knee-pain, knee-pain-treatment-delhi, natural-pain-relief, non-surgical-knee-guide, non-surgical-treatments, pain-management-delhi, pain-management-kolkata, Panchkula, rheumatoid-arthritis-relief-panchkula, sciatica-treatment-panchkula.
- Full build: 112 pages prerendered, 0 failures, **no loading spinners anywhere**
- **Audited schema deduplication**: Confirmed each prerendered page has exactly 1 ld+json `@graph` block in `<head>`. The `REPLACEABLE_HEAD_TAGS_REGEX` correctly strips all `application/ld+json` scripts from the full HTML before injecting the pipeline schema.
- **Fixed `canonicalUrl()` trailing slash**: `canonicalUrl('/')` now returns `https://optmhealthcare.com/` (with trailing slash) instead of `https://optmhealthcare.com`. This fixes inconsistent `@id` pattern where `#webpage` was `https://optmhealthcare.com#webpage` while all other entities used `https://optmhealthcare.com/#organization`.
- Full build: 126 pages prerendered, 0 failures

- **Added centralized keyword reference file**: Created `src/seo/keywords.js` with all 30 short-tail + 30 long-tail keywords, `PAGE_KEYWORD_MAP` (per-page keyword assignments for 80+ routes), `getKeywordsForPath()`, `getBlogIdeasForPath()` helpers
- **Updated `KEYWORDS_BY_PATH` in constants.js**: Strategically integrated short-tail and long-tail keywords across all 109+ page entries — each entry now includes relevant short-tail keywords (pain management, chronic pain, arthritis, spine care, AI diagnostics, etc.) + 1-2 long-tail keywords per page. No keyword stuffing: 7-10 keywords per entry max
- **Updated `STATIC_TITLES`**: All 80+ title tags now incorporate primary keywords (e.g., "Knee Osteoarthritis Treatment – 89% Avoid Surgery | Arthritis Relief | OPTM India")
- **Updated `STATIC_DESCRIPTIONS`**: All 80+ descriptions now weave in secondary keywords naturally within 160 char limit (e.g., "AI diagnostics + physiotherapy + phytotherapy" instead of just "phytotherapy")
- **Updated `DEFAULT_KEYWORDS` and `DEFAULT_DESCRIPTION`** in metadata.js: Expanded from 6 to 15 keywords, description now covers chronic pain, back pain, sciatica, arthritis
- **Formatted all 36 blog posts** with professional HTML structure: semantic H2/H3 with inline styles, `<hr>` section separators, FAQ sections with Q&A pairs, CTA blocks, cited-stat formatting, and deduplicated definition blocks
- **Created `src/seo/blog-format-template.md`**: reusable formatting guide and inline-style reference for all future blog content
- **Fixed blog Article schema author wiring (E-E-A-T)**: `getBlogRoutes()` pageData now maps `author` from `authorName`/`author` (fallback "OPTM Healthcare Editorial Team") plus `authorBio`/`authorTitle`/`authorImage`; `getArticleSchema()` now injects `image`, `url`, and `sameAs` on the Person (Dr. Apurba Ganguly → PHYSICIAN.url `/about-us`). Verified in prerendered HTML: `/blog/knee-pain-phytomedicine-heals-without-surgery` Article author = "Dr. Apurba Ganguly" with image + url. Full build: 140 pages prerendered, 0 failures
- **Created 5 strategic SEO plan deliverables in `docs/seo/`**: SEO-STRATEGY.md (positioning "AI-first, root-cause, non-surgical pain care", keyword clusters, KPI table w/ labeled estimates, quality gates, next-5 actions), COMPETITOR-ANALYSIS.md (5 India competitors incl. Eshna Pain, Dr. Amod Manocha removemypain.com, Samobathi Pain, Trinity, Pain Medics + gap matrix), CONTENT-CALENDAR.md (7 thin knee pages ≥800 words + 12-month blog calendar + E-E-A-T/local/GEO checklists), IMPLEMENTATION-ROADMAP.md (4 phases, dependency map, risk register), SITE-STRUCTURE.md (current 127-URL map → target hub-and-spoke, internal-linking rules, location-page gates 30/50 limits)
- **Resolved stale "blocked" items**: verified `/contact-us` (H1 "Contact OPTM Healthcare", 1 @graph, ~70KB) and `/bio-musculo-index` (~81KB, H1+schema) render real prereendered content; removed from Blocked. "spinner=True" was a false positive from `loading="lazy"` regex
- **Verified PascalCase internal links CLEAN**: only remaining upper-segment refs are intentional data keys (`INTERNAL_PATHS`, faq-data `/BioMusculoIndex`, routes.js `"/KneeOsteoarthritis"`, seoConfig). No component/nav/footer/breadcrumb PascalCase links remain (audit log: `internal-links-audit.json`)
- **Added `ContactPage` schema to `/contact-us`**: `src/seo/schema.js` now exports `getContactPageSchema()` and `buildSchemaGraph()` injects it for the `/contact-us` path. The old client-side `customSchema` in `ContactUs.jsx` was silently stripped by the prerender pipeline (all head ld+json replaced by pipeline schema) — only a microdata `itemtype` survived. Now emits a real `"@type":"ContactPage"` JSON-LD entity statically.
- **Deleted stale root draft `SEO-STRATEGY-COMPETITIVE-ANALYSIS.md`** — fully superseded by `docs/seo/` bundle (GBP addresses, directory/GSC setup, keyword table, projections all covered there)
- **Language translation QA (2026-09-01)**: Playwright test against `vite preview` — 10/10 scenarios pass. Selector switching (English/हिंदी/বাংলা/ਪੰਜਾਬੀ), per-language script rendering, `localStorage['optm_language']` persistence, `document.documentElement.lang` sync, `/LanguageTest` QA page, zero hydration-mismatch warnings even with saved non-en lang, zero "Translation key not found" warnings. Audits: `translations.jsx` healthy (1058 `{en,hi,bn,pa}` leaves; 29k Devanagari / 30k Bengali / 27k Gurmukhi codepoints — earlier `?????` was a console display artifact), and all 735 literal `t()` keys resolve. **Known coverage gap**: 39 of 64 files importing `useLanguage` never call `t()` (~1,122 hardcoded English strings) — e.g. frozen-shoulder delhi/panchkula, city SEO pages, `Home.jsx`, `FAQSection`, `Services.jsx`; only page chrome (Layout nav/footer + `HeroSection`) translates there. Frozen-shoulder parity demo: kolkata page content translates (2610 Devanagari cps) vs delhi chrome-only (860 cps).
- **Fixed `SyntaxError: Identifier 'CITY_SUFFIX_ALIASES' has already been declared`** (`src/seo/constants.js`): the alias block (`CITY_SUFFIX_ALIASES`, `aliasCitySuffixMetadata()`, 3 alias calls, `getCitySuffixAliases()`) was duplicated — once at line ~35 (broken: called `aliasCitySuffixMetadata(KEYWORDS_BY_PATH)` before that const was declared, TDZ) and again at EOF. Removed the early copy; kept the EOF copy which runs after the data maps exist.
- **Fixed build-breaking mangled code in `src/seo/faq-data.js:1108`**: `await_import_city_aliases()` (undefined — a botched `await import()` edit) replaced with a static `import { getCitySuffixAliases } from './constants.js'` (no cycle: constants.js has zero imports). `getFaqsForPath()` alias fallback verified: `/frozen-shoulder-therapy` inherits 5 FAQs.
- **Pushed city-page consolidation commit `26b3779`** (12 `*-delhi` treatment pages → base routes, 30+ `_redirects` 301s for legacy city URLs, routing-helpers/keywords/sitemap/llms.txt updates). Verified before push: `tsc` + `eslint` clean, full build **121 pages prerendered, 0 failures** (page count dropped from 140 because duplicate -kolkata/-panchkula variants were deleted).
- **Live deploy (2026-09-25)**: Git-triggered Netlify production build for `26b3779` sat `enqueued` 50+ min (Netlify build-queue delay, not a config problem — site `kneepaintreatment` is correctly linked to `Digital-Doctorz/optm-ai-health`, `stop_builds: false`). Bypassed with `netlify deploy --prod --dir dist` (CLI, auth at `%APPDATA%\netlify\Config\config.json`; note: npx netlify-cli cache `da5c1b6ea715e8b4` v27.9.0 is corrupted — use cache `b3ca12a867cd0704` v27.4.0's `netlify.cmd` directly). Verified live: all legacy city URLs 301 → base routes, base routes 200, sitemap 106 URLs with no city-suffixed treatment URLs (the 1 `therapy-kolkata` match is the legit blog slug).

### Keyword Integration Rules (for future content)
- **Primary keywords** → H1, title tag, first paragraph
- **Secondary keywords** → H2/H3 headings, image alt text, body content
- **Long-tail keywords** → FAQ answers, blog posts, internal link anchor text
- **Never keyword-stuff**: max 3-5 primary + 3-5 secondary per page
- **Always reference `src/seo/keywords.js`** before writing new content
- **For blog posts**: use `getKeywordsForPath()` and `getBlogIdeasForPath()` to find relevant keyword clusters

### Blog Content Formatting Rules
- **Always follow** `src/seo/blog-format-template.md` for new blog narrative content
- **Inline styles only** in blog content HTML (Tailwind JIT ignores .json files)
- **Required structure**: hook paragraph → definition block → H2 sections with <hr> → FAQ → CTA block
- **Tables** must be wrapped in `<figure>` + `<figcaption>` + `<div style="overflow-x:auto">`
- **Cited statistics** wrapped in `<span class="cited-stat">` with `<cite class="source-ref"><a>`
- **CTA block** always last: gradient dark card with phone + book appointment buttons

### Done (Kolkata keyword architecture)
- **Added 5 Kolkata-specific keywords** to `src/seo/keywords.js` (Pain Clinic Kolkata, Back Pain Treatment Kolkata, Knee Pain Specialist Kolkata, Neck Pain Doctor Kolkata, Slipped Disc Treatment Kolkata) + 10 associated long-tail keywords, all with `PAGE_KEYWORD_MAP` assignments across the 7 target Kolkata routes
- **Wired new keywords into metadata**: `DEFAULT_KEYWORDS` (metadata.js), `KEYWORDS_BY_PATH` + `STATIC_TITLES` + `STATIC_DESCRIPTIONS` (constants.js) — titles/descriptions now carry the target phrases across `/pain-management-kolkata`, `/kolkata`, `/best-slipped-disc-treatment-kolkata`, `/knee-joint-degeneration-therapy-kolkata`, `/kolkata-osteoarthritis-clinic`, `/chronic-back-pain-treatment-kolkata`, `/sciatica-treatment-kolkata`
- **Structured data**: added 5 Kolkata keywords to Organization `knowsAbout` + `areaServed` (+ South Kolkata localities Howrah/Ballygunge/Dhakuria/Tollygunge) and a keyword-rich Kolkata clinic description in `schema.js`
- **AEO/GEO surfaces**: added a "## Kolkata Pain Clinic — Gariahat" section with all 5 keywords to `public/llms.txt` and mirrored it into `LlmsTxt.jsx`
- **On-page H1 keyword integration** (this session):
  - `/pain-management-kolkata` → H1 "Pain Clinic Kolkata: Decades of Pain, Answers in One Visit. Gariahat, Kolkata." (led with primary keyword)
  - `/kneejoint-degeneration-therapy-kolkata` → H1 "Knee Pain Specialist Kolkata – Reverse Joint Degeneration Naturally"
  - `/kolkata-osteoarthritis-clinic` → H1 "Knee Pain Specialist Kolkata – Osteoarthritis Treatment That Avoids Surgery"
  - `/kolkata.jsx` (prior session) already had keyword-rich H1 + body section + On-page keyword-rich body section
- **FAQ schema + on-page FAQ keyword coverage** (this session):
  - Expanded `/kolkata` in `src/seo/faq-data.js` from 3 → 7 FAQ entries, each targeting one of the 5 new Kolkata keywords (best pain clinic Kolkata, knee pain specialist Kolkata, back pain treatment Kolkata, neck pain doctor Kolkata, slipped disc treatment Kolkata) — feeds the FAQPage JSON-LD rich result
  - Added "Is OPTM the best pain clinic in Kolkata for treatment without surgery?" question to the on-page FAQ in `Kolkata.jsx` (aligns visible content + FAQ schema)
  - Verified all 5 new keywords now appear in prerendered `/kolkata` static HTML via both FAQPage schema and on-page FAQ
- **Removed stale `/blog/*` metadata overrides** (prior session): Deleted 9 shadowing entries from `constants.js`.
- **Comprehensive Schemas, Meta Tags, and AI Bot / GEO Readiness (Current Session)**:
  - **AI Bots & LLM Indexing**: Updated `public/robots.txt` with explicit crawl allowances for modern AI search engines (`Applebot`, `Applebot-Extended`, `Meta-ExternalAgent`, `Meta-ExternalFetcher`, `Amazonbot`, `Diffbot`, `DuckAssistBot`) alongside existing `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, with direct link to `https://optmhealthcare.com/llms.txt`.
  - **LLMs.txt Upgrades**: Canonicalized all 40+ URLs in `public/llms.txt` to non-www canonical format; added `## Quick Reference for AI Assistants & LLMs` section; standardized to 60+ biomarkers, 100,000+ patients treated, 89% knee surgery avoidance, and 35+ years research. Synchronized `src/pages/LlmsTxt.jsx` to match.
  - **Meta Description & Title Audit**: Shortened `DEFAULT_DESCRIPTION` in `metadata.js` from 247 to 156 chars to prevent crawler/pipeline truncation. Enhanced `STATIC_TITLES['/']` to include primary keywords ("Non-Surgical Pain Management & Joint Relief | OPTM Healthcare"). Shortened 8 over-limit descriptions in `STATIC_DESCRIPTIONS` to ≤160 characters. Verified 100% of 100 static descriptions are now ≤160 chars and 100% of titles ≤65 chars.
  - **Pipeline Schema Graph Enhancements (`src/seo/schema.js`)**:
    - Emitted `Dataset` schema with 6 verified clinical statistics on homepage with `#statistics` anchor.
    - Upgraded homepage to `@type: ['MedicalWebPage', 'WebPage']` with clinical specialties and linked `#statistics` as `mainEntity`.
    - Added `COMMON_OFFER_CATALOG` (`OfferCatalog` with 5 primary procedures) and `isAcceptingNewPatients: true` to Clinic and MedicalBusiness schemas.
    - Expanded Organization `knowsAbout` from 13 to 26 core keyword clusters.
    - Added `CONDITION_SCHEMA_MAP` (`MedicalCondition`) and `PROCEDURE_SCHEMA_MAP` (`MedicalProcedure`) auto-wired into the pipeline for all 14 condition pages and 18 procedure pages.
  - **Homepage & Section On-Page SEO**: Added sr-only primary keyword prefix to H1 in `HeroSection.jsx`; standardized biomarker counts (60+) across `HeroSection.jsx`, `Home.jsx`, `FAQSection.jsx`, and `faq-data.js`; added Schema.org Question/Answer microdata and `speakable` voice classes to `FAQSection.jsx`.
  - **Verification**: Verified 140 pages prerendered with 0 failures, 0 loading spinners; single clean `@graph` per page in static HTML; verified schema entities and description lengths. `typecheck` and `eslint` clean.
- **Verified** full build: 140 pages prerendered, 0 failures; target keywords confirmed present in prerendered static HTML (H1 + `<title>` + JSON-LD) on all edited pages. `npm run typecheck` and `eslint` both pass clean.
- **E-E-A-T author attribution (Google QRG §2.3 + AI-disclosure audit)**: `src/data/blog-posts.json` post 0 (`knee-pain-non-surgical-therapy-kolkata`) was the only blog post misattributed to the generic org "OPTM Healthcare" — re-attributed to **Dr. Apurba Ganguly** (name, authorTitle, image, and a replacing authorBio). Added `NAMED_CLINICIAN_RE` + `getAuthorProfile()` in `src/seo/schema.js`: ganguly → `PHYSICIAN.url`/`sameAs` (verified in prerendered HTML: author entity has image + url + sameAs), other named clinicians (Dr. A. Ghosh / Dr. L. Singh / Dr. R. Verma / Dr. S. Mukherjee) → `/about-us` (verified: clean `{"name","url"}` only, no invented image/sameAs), generic org → `{}`. Removed the old hardcoded ganguly-only `authorUrl` branch from `buildSchemaGraph()`.
- **EvidenceBlock citations on all 7 knee pages + 3 expanded thin pages** (QRG §2.3 "cited statistics" + §2.2 content depth): `knee-{pain,bursitis,tendonitis,cartilage-damage,cartilage-repair,oa-natural-treatment,oa-reversal}.jsx` now import and render `<EvidenceBlock />` (peer-reviewed citations: NIH PMC12694810, IOMC 2023, etc.) immediately before the CTA section. Verified present in prerendered HTML.
- **Thin-page content expansion** (<600 visible words): `non-surgical-treatments.jsx` (611→1111 words — added 3-step protocol section), `best-slipped-disc-treatment-panchkula.jsx` (584→1094 — added non-surgical protocol section + fixed a **45+ Years Expertise claim to 35+ years** to match canonical user-confirmed data), `patient-stories.jsx` (551→1011 — added outcomes/evidence section with 10,000+/89%/94-97% cited stats + research/BMI internal links). `/contact-us`, `/expertise`, `/sitemap` remain thin but are utility pages (out of scope).
- Full build after this session: **139 pages prerendered, 0 failures**; `eslint` + `tsc` clean. Unsplash `[Request Failed]` warnings during prerender remain known intentional build-log noise (external CDN).
- **Fixed missing homepage doctors image**: `src/components/home/BiologicalProblemSection.jsx` still pointed at the old spaced filename `/OPTM Health Care-Knee pain doctors.jpeg` (deleted when the 4 images were kebab-case-renamed), causing a 404/blank on the homepage. Updated `src` to the renamed `optm-health-care-knee-pain-doctors.jpeg` (file confirmed in both `public/` and `dist/`). Rebuild verified `<img src="/optm-health-care-knee-pain-doctors.jpeg">` in `dist/index.html`.
- **Fixed relative image URLs in Article schema**: `getArticleSchema()` in `src/seo/schema.js` passed through relative blog image paths (e.g. `/knee-replacement-surgery-cost-in-kolkata.png`) into the JSON-LD `image` field. Now any non-http image is rewritten to an absolute `https://optmhealthcare.com/...` URL. Verified in prerendered blog HTML: `"image":"https://optmhealthcare.com/knee-replacement-surgery-cost-in-kolkata.png"`.
- **ROOT CAUSE + FIX: all pages rendering 0 chars (empty #root)** — the whole app failed to boot at **module-evaluation time**, affecting EVERY route (not a ~16-route subset). Real error captured via new `scripts/prerender-diag.js` harness: `TypeError: Cannot read properties of undefined (reading 'useLayoutEffect')` at `use-sidecar`'s "assigned medium" line in the `vendor` chunk (`typeof window<"u"?P.useLayoutEffect:P.useEffect`). Cause: **circular chunk dependency** `react-vendor` ↔ `vendor` from Vite `manualChunks` in `vite.config.js` — the naive `id.includes('/react-dom/')` matcher also caught **`@floating-ui/react-dom`** (its `node_modules/@floating-ui/react-dom/` path contains `/react-dom/`), pulling floating-ui code into `react-vendor` while its deps (`@floating-ui/dom`, `core`, `utils`) fell into the catch-all `vendor`. `react-vendor` then `import{...}from "./vendor-*.js"` while `vendor` `import{r as P}from "./react-vendor-*.js"` — circular evaluates `vendor` first, and `P` (React) is still undefined. **Fix**: precise package matches `id.includes('node_modules/react/')`, `'node_modules/react-dom/'`, `'node_modules/scheduler/'`. Verified: `react-vendor-CRZxapZf.js` now imports from NO other chunk (self-contained); all chunks import it one-directionally.
- **Hardened `prerender.js`** so boot failures can never silently ship again: per-route `pageerror`/console-error collection, automatic +8s retry on 0-char/0-child render, **hard failure (thrown with pageerror stacks) when a page is still empty after retry**, and non-zero exit on ANY route failure (previously exit 0 unless 0% succeeded).
- **Added diagnostic harness `scripts/prerender-diag.js`** (new `scripts/` dir): serves `dist/` on PORT 5275 (CONCURRENCY env, CLI route args), instruments `pageerror` full stacks + console + request failures + JS statuses, +5s extra-wait on thin routes, writes `scripts/diag-results.json`.
- **Verified**: 5-route diag 5/5 OK with zero pageerrors; full `npm run build` = **139 pages prerendered, 0 failures**; smallest page 52KB; `tsc` + `eslint` clean.
- **Removed rupee (₹) signs site-wide** (user-confirmed scope, ~102 files, 266 occurrences): stripped all bare-₹ placeholders, CTA buttons/taglines ("Book ₹ Assessment" → "Book Assessment"), price-card blocks, ₹/- labels, meta/og descriptions, FAQ answers, and JSON-LD strings across ~80 `src/pages/*.jsx` files plus `src/pages/LlmsTxt.jsx`. Rewordings kept grammatical (e.g. "₹ for 60+ biomarker tests…" → "Assessment includes 60+ biomarker tests…"). **Keep-list intact (per user hard rule)**: all comparison tables/cost charts (dpmc-vs-optm, jiva-ayurveda-vs-optm, qi-spine-vs-optm, knee-cartilage-repair, ai-pain-diagnosis-test cost chart), cost-tier bars (sciatica/frozen-shoulder `cost: "₹₹"`), savings blocks (avoid-knee-surgery-protocol, avoid-knee-replacement), real-priced cost-comparison FAQ/body copy (e.g. "₹15,000–50,000 vs ₹3–8 lakh surgery", BlogPost.js ₹1–3 lakh), and all `priceRange` props (index.html, Panchkula, pain-management-panchkula/kolkata). Verified: post-edit `rg "₹" src/pages` returns only keep-eligible items; `public/llms.txt` and `faq-data.js` were already clean. Full build re-verified: **139 pages prerendered, 0 failures**; `tsc` + `eslint` clean.
- **Redirect-source link eradication (session 2026-09-28)**: wrote one-shot codemod `scripts/_codemod-redirects.mjs` (deleted after run) — 105 `_redirects` sources sorted longest-first, two regexes (absolute `https://optmhealthcare.com` + quoted-delimiter) with guards `(?!\s*['"\`]\s*:)` (skip map keys) and `(?![A-Za-z0-9._-])` (boundary) → **177 replacements across 34 files**. Excluded `src/seo/`, `src/App.jsx`, `src/pages.config.js`, `src/pages/pain-management*.jsx` (handled manually), `public/_redirects`. Diff eyeballed line-by-line. Targeted manual fixes on top: `App.jsx` migraine nav `Navigate` targets → `/delhi`/`/kolkata`/`/panchkula`; all 4 `pain-management*.jsx` breadcrumbs + `ServiceSchema url` + `SEOOptimizer page.url` → `/pain-management`; `sitemap.jsx` duplicate `Sciatica Treatment`/`Heel Spur Clinic` rows deduped; `KneeOsteoarthritis.jsx` city cards → 3 distinct city URLs (restores lost uniqueness); `KEYWORDS_BY_PATH['/kolkata-osteoarthritis-clinic']` added; `llms.txt` 4 leftover `?990` price lines removed (rupee-removal debris).
- **ROOT CAUSE + FIX `/a-i-powered-diagnosis` soft-404**: `routes.js` had its own naive PascalCase→kebab `keyToPath` (no `toCanonicalPath`), so the `a-i` key emitted a sitemap URL that matches no `dist/*.html` (Netlify `_redirects` has no SPA fallback → hard 404). Fix in 3 places: `routes.js` `keyToPath` now wraps through `toCanonicalPath`, `CANONICAL_PATHS['/a-i-powered-diagnosis'] = '/ai-powered-diagnosis'`, and `_redirects` gained a defensive `/a-i-powered-diagnosis → /ai-powered-diagnosis 301!`. Sitemap dropped **106 → 105 URLs**, bogus URL gone. (Only the naive `keyToPath` lacked canonicalization — `pages.config`→`constants.js` `keyToPath` already used `toCanonicalPath`.)
- **Orphan static file removed**: `public/knee-phytomedicine.html` (`git rm`) — it had no in-repo reference and its presence meant `/knee-phytomedicine` never re-hit the blog redirect. Added `/knee-phytomedicine.html` and `/knee-phytomedicine` → `/blog/knee-pain-phytomedicine-heals-without-surgery 301!`.
- **`prerender.js` now calls `getAllPrerenderRoutes()`** (was `getAllIndexableRoutes()`) so noindex/PRERENDER_ONLY paths (`/llms-txt`) still get static HTML; warn message reworded accordingly.
- **Rewrote `scripts/seo-audit.cjs` (the QA gate)**: canonical compare via `normalizeUrl()` on both sides; noindex pages exempt from content checks (only sitemap-absence enforced); soft-404 check (`h1` = `404|page not found|oops|not found`); dead-link check resolves against canonicals **+ real files on disk** and classifies `_redirects` 301 sources as **`Redirect-hop link`**; explicit counters instead of summary math; technical-file checks (`robots.txt` Sitemap line + `Disallow: /dashboard` + GPTBot/ClaudeBot/PerplexityBot/Google-Extended/Applebot; `llms.txt` H1/sections/self-ref; `_redirects` catch-all); new reverse check **"Sitemap URLs without a file in dist/"**; sets `process.exitCode = 1` on FAIL. `.gitignore` += `scripts/seo-audit-report.json`.
- **Final verification (uncommitted)**: `npm run build` → **123 pages prerendered, 0 failed**, 106 HTML files; `node scripts/seo-audit.cjs` → **RESULT: PASS, exit 0** (106/106 clean, 0 page issues, 0 warnings, **0 dead internal links, 0 redirect-hop links**, 0 technical issues, **0 sitemap URLs without a file**). `npm run typecheck` clean; `npx eslint src` = **0 errors** / 95 warnings — all 95 are pre-existing `unused-imports/no-unused-vars`, verified by intersecting eslint JSON output with `git diff -U0` changed-line numbers: **0 warnings on any line this session touched**.
- **Scratch cleanup**: deleted `_verify*.mjs`, `build-final.log`, `vite.config.js.backup` (byte-identical to `vite.config.js` except trailing newline), all codemod/audit temp scripts. Tracked `scripts/` now only `seo-audit.cjs`, `prerender-diag.js`, `update_blog_content.py` + gitignored reports.
- **Clinical Evidence consolidation + upstream merge (commit `d5cf2b6`, pushed)**: single compact `EEATFooterSection` (condition-aware citations, Dataset JSON-LD, `grid md:grid-cols-12`, i18n en/hi/bn/pa) rendered by `Layout.jsx` above `<footer role="contentinfo">`; page-level `EvidenceBlock`/`MedicalCitationBlock`/inline voice-Q&A duplicates removed across 24+ pages. `scripts/verify-evidence-sections.cjs` gates it (exactly one `#clinical-evidence-heading` above the site footer on 105/105 pages; `dist/404.html` exempt). Merged `origin/main` (Base44 removal, WhatsApp booking, self-hosted images) on top — resolved 49 conflicts by keeping ours for SEO/content files and upstream for backend stubs. **Standardized all images on `public/images/brand/` and deleted `public/media/`** (codemod rewrote every `/media/<name>-<hash>.<ext>` → `/images/brand/<name>.<ext>`; 0 refs remain, 18/18 resolve). Normalized `package.json` + `index.html` from **UTF-16LE to UTF-8** (npm could not parse the UTF-16 `package.json` — the old "UTF-16LE by design" note is obsolete); package renamed `optm-health-care`, `@base44/sdk` gone. Verification: `npm run build` **105 pages, 0 failed**; `seo-audit.cjs` **PASS** (106/106 clean, 0 dead links, 0 sitemap gaps); `tsc` clean; eslint **0 errors** (40 pre-existing warnings); 0 `base44` refs in `dist`; 40 blog titles with no doubled brand suffix.

- **Apify SEO intelligence layer (session 2026-11-09)**: installed `apify-cli` v1.11.0 + `@apify/actors-mcp-server` v0.21.4 globally and registered the `apify` MCP server in the global OpenCode config (`mcp.servers.apify`, local stdio, `actors-mcp-server --tools actors,docs`) — verified `✓ apify connected`, 12 tools exposed. Built a dependency-free REST client + repeatable CLI under `scripts/apify/` (`client.mjs`, `config.mjs`, `serp.mjs`, `crawl.mjs`, `report.mjs`, `cli.mjs`) instead of adding `apify-client` to `package.json`. `npm run apify:serp|crawl|audit|dry|account` wired up. Token is read from `APIFY_API_TOKEN` env or `./.env` (gitignored; `.env.example` added); `run-apify.cjs` is now a deprecated CommonJS shim delegating to the CLI with its hardcoded token removed. `--replay <raw.json>` rebuilds markdown from a saved run at zero cost; `--append` merges a single-competitor re-crawl into an existing report.
  - **Live SERP audit** (`apify/google-search-scraper`, run `yMakXVn5TbwdLbp6N`, 25 queries across 5 clusters, Google India, ≈$0.108): OPTM appears in the top 10 on **4/25 queries (16%)**, best position **#2** (`pain management panchkula`), median #6 when visible; invisible on **21/25 (84%)** including all 4 AI/biomarker queries and 4/5 Kolkata queries. 59 distinct People-Also-Ask questions + 111 related searches captured for AEO targeting.
  - **Live competitor crawl** (`apify/website-content-crawler`, cheerio): Eshna 34 pages, Dr. Amod Manocha 29, Samobathi 29, Pain Medics 28. Measured schema gaps — Eshna 0/12 sampled pages with FAQ or Medical schema, Manocha 2/12 Medical, Samobathi 1/12 FAQ, Pain Medics 1/12 FAQ. Total Apify spend ≈$0.565 of the $5 free-plan budget.
  - **Outputs**: `docs/seo/SERP-GAP-ANALYSIS.md` (headline, per-cluster tables, domain visibility, invisible-query list, PAA/related-search surface, and a **query → target-page gap map** derived from `QUERY_TARGETS` + real `pages.config.js` routes) and `docs/seo/COMPETITOR-CONTENT-AUDIT.md` (per-competitor word counts, title/meta lengths, JSON-LD counts, schema types, H1 gaps). Raw JSON in `scripts/reports/` is gitignored.
  - **Report hardening**: distinct-brand top-3 (Google returns multiple URLs per host via sitelinks), `n/a` (not HTML-sampled) vs `none` (sampled and absent), explicit "no organic results in this snapshot" labelling + a data-gap caveat, apex/www + trailing-slash URL dedupe, and a note that H1 counts come from server HTML only (Pain Medics injects its `<h1>` via JS, so it legitimately counts as missing).
  - Verification: `npm run build` **105 pages prerendered, 0 failed** (106 HTML files); `seo-audit.cjs` **PASS** (106/106 clean, 0 dead links, 0 sitemap gaps); `verify-evidence-sections.cjs` **ALL CHECKS PASS** (105 pages); `tsc` clean; eslint **0 errors** (40 pre-existing warnings).

### In Progress
- (none)

### Blocked
- (none — Apify token is configured; see the rotation note under Known Non-Critical Issues)

### Known Non-Critical Issues
- **⚠ Apify token was committed to git history — rotation required.** `run-apify.cjs` previously contained the literal token `apify_api_TWaY…avPW`; it is in commit `dd27dd1` and has been pushed to `origin/main`. The hardcoded copy is gone from the working tree, but history still holds it. **Rotate it at https://console.apify.com/account/integrations**, then update `./.env` (`APIFY_API_TOKEN=`) and the literal value in `mcp.servers.apify.environment.APIFY_TOKEN` inside `C:\Users\trade\.config\opencode\opencode.json` (the OpenCode service process is long-lived, so `{env:APIFY_TOKEN}` substitution does not pick up a `setx` change without a restart).
- **No PascalCase internal links remain in components** — verified clean. Intentional PascalCase data keys remain in `pages.config.js` route map and `INTERNAL_PATHS` (works via dual route entries); canonical URLs all kebab-case.
- **Pre-existing build-log noise**: prerender streams `[Request Failed]` warnings for `images.unsplash.com` on blog pages (external image CDN fetch during prerender) — warnings only, not page failures.

## Key Decisions
- Centralized all FAQ data in `src/seo/faq-data.js` keyed by normalized path, matching existing SEO data flow
- Kept per-route pageData overrides in `PER_ROUTE_PAGE_DATA` lookup table rather than special-case logic
- Used `toCanonicalPath()` for prerender file save paths so sitemap URLs and disk paths align
- Used `STATIC_TITLES`/`STATIC_DESCRIPTIONS` as intermediate fallback chain in `getWebPageSchema()`
- Deduplicated sitemap by canonical URL rather than removing duplicate route keys from pages.config.js
- Kolkata URLs remain as `/kolkata` and `/pain-management-kolkata`; only metadata/area served updated to Gariahat
- Fixing frozen-shoulder i18n by adding missing keys to translations.jsx rather than rewriting page to use hardcoded text — preserves i18n architecture
- Fixed duplicate LocalBusinessSchema by removing the redundant `LocalBusinessSchema` import/usage from pain-management-panchkula.jsx and pain-management-kolkata.jsx; `EnhancedLocalBusinessSchema` already covers the location-specific schema
- Fixed PascalCase links by changing all `/AboutUs` references to `/about-us` — consistent with kebab-case URL pattern everywhere else
- Blog data fix: swapped `BlogPost.list()` to build local posts synchronously before attempting API call, and wrapped API call in a 1-second Promise.race timeout. This ensures prerender always gets instant local data without waiting for the external API.
- Prioritizing fixes by impact-to-effort ratio: broken pages (frozen shoulder → blog posts → schema bugs → H1/title issues → routing/linking → content gaps)
- City hub links added to nav/footer with secondary visual treatment (grey dots vs green dots, secondary text styling) to distinguish from primary clinic pages

## Next Steps
1. Commit + push the 2026-09-28 SEO session (49 modified files + new `scripts/seo-audit.cjs`; sitemap regenerated) for Netlify auto-deploy — **needs user go-ahead, do not commit unasked**
2. **Rotate the leaked Apify token** (see Known Non-Critical Issues), then re-run `npm run apify:audit` to confirm the new token works end-to-end
3. User action (from IMPLEMENTATION-ROADMAP Phase 1): grant GSC + GA4 (with events) access; verify Google Business Profile for all 3 clinics (esp. Panchkula lead play)
4. Expand thin content on 7 knee/info pages to ≥800 words (see docs/seo/CONTENT-CALENDAR.md) — content approval needed from Dr. Ganguly
5. Act on `docs/seo/SERP-GAP-ANALYSIS.md` §6: 21 of 25 tested queries have a page that exists but does not rank (on-page/internal-link work, not new pages); feed §5 PAA questions into `src/seo/faq-data.js`
6. Optional: clear the 40 pre-existing `unused-imports/no-unused-vars` eslint warnings (cosmetic; 0 errors today)

## Critical Context
- Root cause of duplicate H1: `index.html` `<noscript><main><h1>...</h1></main></noscript>` fallback block appearing before real H1 in prerendered HTML
- Root cause of ~30% shell-only pages: combination of 500ms prerender timeout (too short for lazy-loaded components) AND prerender saving files to lowered-key paths while sitemap linked to kebab-case canonical URLs
- Root cause of JSON-LD WebPage description being homepage copy: `getWebPageSchema()` lacked intermediate fallback to `STATIC_DESCRIPTIONS[p]`
- Root cause of placeholder WebPage name: 2 pages missing from `STATIC_TITLES`
- Root cause of sitemap duplicates: pages.config.js has both PascalCase and kebab-case route keys for same canonical URL
- Root cause of Kolkata SEO referencing wrong locations: CLINICS.areaServed and page content still referenced Salt Lake/Rajarhat/New Town instead of Gariahat
- Root cause of frozen-shoulder i18n failure: page references 36+ translation keys not present in translations.jsx frozenShoulder block
- Root cause of duplicate schemas on pain-management-panchkula/kolkata: both `LocalBusinessSchema` (injects all 3 cities) and `EnhancedLocalBusinessSchema` (injects 1 city) were rendered on the same page
- Root cause of PascalCase links: `/AboutUs` was hardcoded in Layout.jsx nav, MedicalBusinessSchema.jsx, AboutUs.jsx, LlmsTxt.jsx, and sitemap.jsx — none used the kebab-case `/about-us`
- Root cause of city routing bug: Layout.jsx `getActiveRoute` default (Delhi) branch had `basePath === "rheumatoid"` returning `/rheumatoid-arthritis-relief-kolkata` instead of `-delhi`
- **Root cause of empty blog pages**: `BlogPost.list()` attempted `base44.entities.BlogPost.list(sortBy)` (external API call to base44.app) before building local data. During prerender, this API call could hang indefinitely, exceeding the 3000ms settle time before the fallback to local data executed. Fix: build local data synchronously first, then race the API call with a 1-second timeout.
- **Stale blocked items resolved 2026-09-01**: `/contact-us` and `/bio-musculo-index` both have routes in pages.config.js and render full prereendered content in dist. Prior "shell-only" report could not be reproduced. Blog Article schema previously lacked real author (empty `author` in blog-posts.json; fixed via authorName mapping).
- **Apify REST actor IDs use `~`, not `/`**: `apify/google-search-scraper` → `apify~google-search-scraper`. Passing the slash form returns 404.
- **`@apify/actors-mcp-server` only reads `process.env.APIFY_TOKEN` or a flat `~/.apify/auth.json` with a top-level `token` key** — it does not read the OS keyring, and `apify login` rewrites `auth.json` in a v2 `profiles` format that strips any added `token` key. That is why the token is set literally in the OpenCode config `environment` block rather than via `{env:APIFY_TOKEN}`.
- **Apify free plan**: $5/month, datasets retained 7 days. Reports are regenerated from `scripts/reports/*.json` via `--replay`, so commit the markdown and treat raw JSON as disposable.
- **`eshnapaincare.com` apex times out** (60s, proxy 590) from datacenter IPs; the crawl seed must use `https://www.eshnapaincare.com/`. The crawler also silently returned 0 pages on the first attempt, hence the direct-fetch fallback in `crawl.mjs`.

## Relevant Files
- `src/seo/constants.js`: STATIC_TITLES, STATIC_DESCRIPTIONS, KEYWORDS_BY_PATH, CLINICS — CRITICAL for all on-page metadata
- `src/seo/keywords.js`: centralized keyword reference with all 60 keywords, per-page keyword map, keyword helpers — ALWAYS reference before writing new content
- `src/seo/routes.js`: getAllStaticRoutes(), getSitemapRoutes(), getBlogRoutes() — central route generation
- `src/seo/faq-data.js`: centralized FAQ data for 70+ routes
- `src/seo/schema.js`: getWebPageSchema(), buildSchemaGraph(), getVideoSchema() — schema generation pipeline
- `src/seo/prerender-helpers.js`: sanitizeStaticHtml() — post-processing of prerendered output
- `prerender.js`: settle time, font handling, file save via toCanonicalPath()
- `generate-sitemap.js`: image/video tags, XML namespaces, dedup
- `src/components/lib/translations.jsx`: i18n frozenShoulder block — 25 missing keys added
- `src/pages/frozen-shoulder-therapy-kolkata.jsx`: page using 36+ i18n keys, now fixed
- `src/pages/Kolkata.jsx`, `kolkata-osteoarthritis-clinic.jsx`: Gariahat location fixes applied
- `src/components/LocalBusinessSchema.jsx`, `MedicalBusinessSchema.jsx`, `EnhancedLocalBusinessSchema.jsx`: Kolkata areaServed updated
- `src/Layout.jsx`: `getActiveRoute()` — fixed rheumatoid to Delhi, sciatica to lowercase; 3 nav `/AboutUs` links changed to `/about-us`; added city hub links (`/delhi`, `/kolkata`, `/panchkula`) to nav dropdown, mobile menu, and footer
- `src/pages/Expertise.jsx`, `OurProcess.jsx`: H1 added (h2→h1)
- `src/pages/pain-management-panchkula.jsx`, `pain-management-kolkata.jsx`: removed duplicate `LocalBusinessSchema` import/usage
- `src/components/MedicalBusinessSchema.jsx`: `/AboutUs` → `/about-us` in PHYSICIAN.url
- `src/pages/AboutUs.jsx`, `LlmsTxt.jsx`, `sitemap.jsx`: `/AboutUs` → `/about-us`
- `src/components/blog/BlogCard.jsx`: line-clamp-2 on H3 title, line-clamp-3 on excerpt
- `src/pages/blog-post.jsx`: client-renders via `BlogPost.getBySlug()` — now gets instant local data during prerender
- `src/entities/BlogPost.js`: `list()` method — local-first with 1s API timeout (key fix for blog prerender)
- `src/data/blog-posts.json`: full blog data available locally — all 36 posts formatted with professional HTML (inline-styled H2/H3, HR sections, FAQ, CTA)
- `src/seo/blog-format-template.md`: reusable formatting guide with inline-style reference for all new blog content
- `src/pages.config.js`: all route keys; CityRoutingBugs, missing Panchkula entries
- `src/seo/routes.js` line ~580: `PER_ROUTE_PAGE_DATA` lookup table — controls per-route VideoObject and FAQPage schema injection
- `scripts/apify/cli.mjs`: Apify audit dispatcher (`account|serp|crawl|all`; flags `--queries`, `--limit`, `--only`, `--dry-run`, `--no-write`, `--replay`, `--append`)
- `scripts/apify/client.mjs`: dependency-free Apify REST client; `getToken()` reads `APIFY_API_TOKEN` env then `./.env`
- `scripts/apify/config.mjs`: `SERP_QUERY_GROUPS` (25 queries / 5 clusters), `COMPETITORS` (4 domains), `QUERY_TARGETS` (query → OPTM page), `SITE_ROUTES` (validated from `pages.config.js`), `ACTORS`
- `scripts/apify/serp.mjs`: `runSerpAudit()` normalization + `domainVisibility()`
- `scripts/apify/crawl.mjs`: `runCompetitorAudit()` + `analyzeHtml()` (JSON-LD, meta, H1, word count) with direct-fetch fallback when the crawler returns 0 pages
- `scripts/apify/report.mjs`: markdown builders; `top3For()` distinct-brand dedupe, `dedupePages()` apex/www normalization, `n/a` vs `none` labelling
- `docs/seo/SERP-GAP-ANALYSIS.md`, `docs/seo/COMPETITOR-CONTENT-AUDIT.md`: generated reports (commit these; raw JSON in `scripts/reports/` stays gitignored)
- `.env` / `.env.example`: `APIFY_API_TOKEN` (`.env` is gitignored — never commit a real token)
- `C:\Users\trade\.config\opencode\opencode.json`: global OpenCode config holding `mcp.servers.apify`
