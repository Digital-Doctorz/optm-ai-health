# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

OPTM Healthcare — an India-focused non-surgical pain management clinic site (AI diagnostics + phytotherapy), live at https://www.optmhealthcare.com. Clinics in Delhi (South Extension), Kolkata (Gariahat), and Panchkula (Sector 11). Founder: Dr. Apurba Ganguly (35+ years). Core brand color is green (primary HSL 158 100% 29%) with an amber accent (43 96% 58%).

## Commands

Run from the repo root (the `npm` binary is available; Node modules are installed).

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server on `http://localhost:5174` (`vite`, `strictPort`) |
| `npm run build` | Full production pipeline: `node generate-sitemap.js && vite build && node prerender.js && node scripts/verify-build.mjs` |
| `npm run preview` | `vite preview` — serve the production `dist/` locally |
| `npm run lint` | `eslint . --quiet` (errors only; ~95 pre-existing unused-import warnings on untouched lines are expected) |
| `npm run lint:fix` | `eslint . --fix` |
| `npm run typecheck` | `tsc -p ./jsconfig.json` |
| `npm run audit:seo` | `node scripts/seo-audit.cjs` — QA gate: canonical URLs, noindex pages, soft-404s, dead links, `robots.txt`/`llms.txt`/`_redirects` checks; exits non-zero on FAIL |

There is **no test framework** configured (no `test` script in `package.json`). Verify UI changes by running `npm run dev` and `npm run preview`, and verify SEO/prerender output with `npm run build` + `npm run audit:seo`.

## Architecture (big picture)

**Entry & bundling**
- `index.html` → `src/main.jsx` → `src/App.jsx`. Vite alias `@` maps to `./src` (`vite.config.js`).
- `vite.config.js` `manualChunks` splits vendor chunks by package. The `react`/`react-dom`/`scheduler` matcher is **intentionally precise** — a naive `/react-dom/` match also catches `@floating-ui/react-dom` and recreates a `react-vendor` ↔ `vendor` circular chunk dependency that breaks boot. Do not relax that matcher.
- `build` output goes to `dist/`; Netlify publishes `dist` (`netlify.toml`).

**Routing**
- `src/pages.config.js` auto-generates the `PAGES` registry from `src/pages/` (React.lazy imports). The only editable value there is `mainPage: "Home"`. Route keys are kebab-case (e.g. `knee-osteoarthritis`); `Home` maps to `/`.
- `src/App.jsx` registers one `Route` per canonical path (dedupes PascalCase/kebab duplicates via `keyToPath`), plus hardcoded 301 `Navigate` redirects for legacy city-suffixed URLs (Delhi/Kolkata/Panchkula variants) and a `*` fallback to `PageNotFound`. `/blog/:slug` renders `pages/blog-post.jsx` via `BlogPost.getBySlug()`.
- `src/Layout.jsx` wraps every page: `LanguageProvider`, schema/meta head tags (`StaticGEOSchema`, `NoScriptSEO`, `MedicalBusinessSchema`, `MetaTagsManager`, `ApolloTracker`, `ResourceHints`), desktop nav (top bar + mega-menu bottom bar), mobile hamburger panel, footer, floating WhatsApp CTA, sticky mobile CTA, `AppointmentModal`, `FloatingReviews`. `<main>` gets `pt-14 lg:pt-[6.25rem]` to clear the fixed nav.

**Pages & components**
- `src/pages/` (~110 route components): homepage, condition/treatment pages, city hubs (`delhi`, `kolkata`, `panchkula`), comparison pages (`qi-spine-vs-optm`, etc.), blog listing, sitemap, terms.
- `src/components/ui/` — shadcn-style Radix primitives (button, card, dialog, sheet, tabs, select, etc.) built with `cva` (class-variance-authority) + `cn` (`@/lib/utils`). All Tailwind classes resolve from CSS variables in `src/index.css` (`--primary`, `--card`, `--muted`, etc., light + `.dark`).
- `src/components/home/` — homepage sections (`HeroSection` eagerly imported for LCP, `BiologicalProblemSection`, `OptmAdvantageCard`).
- `src/components/blog/` — blog rendering components (`BlogCard`, `BlogNarrativeRenderer`, `BlogFAQAccordion`, CTA blocks, etc.).
- `src/components/kolkata/ConditionPageLayout.jsx` — Kolkata city-page layout wrapper.
- `src/lib/` — `query-client.js` (TanStack Query, `refetchOnWindowFocus: false`, `retry: 1`), `AuthContext.jsx`, `NavigationTracker.jsx`, `PageNotFound.jsx`, `utils.js` (`cn` helper).

**SEO / prerender pipeline (changes must flow through this)**
- `src/seo/constants.js` — `STATIC_TITLES`, `STATIC_DESCRIPTIONS`, `KEYWORDS_BY_PATH`, `CLINICS`, `keyToPath`, `toCanonicalPath`, `canonicalUrl`, `shouldIndexPage`, `INTERNAL_PATHS`. Titles ≤65 chars, descriptions ≤160 chars.
- `src/seo/routes.js` — `getAllStaticRoutes()`, `getBlogRoutes()`, `getAllPrerenderRoutes()` (static + blog + `/llms-txt`), `getSitemapRoutes()` (dedupes by canonical URL). `PER_ROUTE_PAGE_DATA` injects `VideoObject` for `/`, `/patient-stories`, `/patientstories`; FAQs come from `src/seo/faq-data.js` via `getFaqsForPath()`.
- `src/seo/schema.js` — `buildSchemaGraph()` emits one `@graph` ld+json block per page (Organization, Clinic/MedicalBusiness, WebPage/MedicalWebPage, MedicalCondition, MedicalProcedure, OfferCatalog, Dataset, ContactPage for `/contact-us`, Article for blog). `getWebPageSchema()` falls back through `STATIC_TITLES`/`STATIC_DESCRIPTIONS`.
- `prerender.js` — Puppeteer prerender (3000ms settle, fonts enabled), per-route `pageerror`/console collection, 0-char retry, hard failure on empty pages, non-zero exit on any route failure. Files saved via `toCanonicalPath()` so disk paths match sitemap URLs.
- `generate-sitemap.js` — emits `sitemap.xml` with `<image:image>` for blogs and `<video:video>` for video pages; dedupes by canonical URL.
- `src/seo/prerender-helpers.js` — `sanitizeStaticHtml()` strips leftover `<noscript>` shell H1 and stray tags before pipeline schema injection.
- `scripts/seo-audit.cjs` — QA gate run as the last build step; also runnable standalone via `npm run audit:seo`.

**i18n**
- `src/components/lib/translations.jsx` — all `{en, hi, bn, pa}` leaves (~1058 keys). `src/components/hooks/useLanguage.jsx` — `LanguageProvider` + `useLanguage()`; persists to `localStorage['optm_language']` and syncs `document.documentElement.lang`. Supported: `en`, `hi` (हिंदी), `bn` (বাংলা), `pa` (ਪੰਜਾਬী). Only page chrome (Layout nav/footer + HeroSection) reliably translates on some pages; ~1,122 hardcoded English strings remain across page bodies — do not add new hardcoded English copy if you can route it through `t()`.

**Design system (relevant to UI/UX work)**
- Tokens live in `src/index.css` `@layer base :root` / `.dark` (HSL variables). Primary = green, secondary = green tint, accent = amber, `radius = 1rem`.
- `tailwind.config.js` safelists dynamic color classes (`bg-{c}-50/100/600`, `text-{c}-600/700`, `border-{c}-200` for amber/blue/emerald/green/orange/purple/red/teal/yellow) because page data composes class names at runtime that Tailwind's scanner cannot see. If you add a new dynamic color, add it to `DYNAMIC_COLORS` or it will compile to nothing.
- `src/globals.css` — resets, focus outlines (2px solid #22c55e), 44px touch targets, smooth scroll, `content-visibility: auto` off-screen sections.
- Animations via Framer Motion (`motion`, `AnimatePresence`) and CSS keyframes in `src/index.css` (`heroFade`, `fadeInUp/Left/Right`). Respect `prefers-reduced-motion` (globals.css forces 0.01ms durations).

**Constraints to honor**
- All SEO metadata must exist in prerendered static HTML, not just client-side JS. Never rely on client-side-only injections for titles/descriptions/schema — they are stripped by the prerender pipeline.
- Preserve existing URL structure; only fix content/metadata/schema/layout. Do not invent data; label estimates.
- No keyword stuffing (max ~7-10 keywords per `KEYWORDS_BY_PATH` entry; 3-5 primary + 3-5 secondary per page). Reference `src/seo/keywords.js` before writing copy.
- Keep the rupee (₹) removal scope: only comparison tables/cost charts, cost-tier bars, savings blocks, real-priced copy, and `priceRange` props may retain ₹.
- `pages.config.js` is auto-generated — do not hand-edit the `PAGES` object beyond `mainPage`; adding a page means creating a file in `src/pages/`.

## UI/UX enhancement notes

- The nav is a fixed two-tier bar (top: logo/language/phone/book; bottom: mega-menu conditions/science/locations + treatments/process/stories/about/blog). Mobile uses a hamburger panel with `AnimatePresence`. When reworking layout, keep `pt-14 lg:pt-[6.25rem]` on `<main>` and the floating WhatsApp/sticky-CTA layers above content.
- `src/components/ui/` primitives use `cva` variants (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`; `sm`/`default`/`lg`/`icon`). Prefer composing these over inline arbitrary classes for new interactive elements.
- Homepage above-the-fold = `HeroSection` (eager import for LCP) followed by lazy sections (`WhyChooseUsSection`, `AwardsCarousel`, `ProblemSection`, `ProcessSection`, `ScientificRevolutionSection`, `LeadershipTestimonialsSection`, `TeamSection`, `FAQSection`).
- Brand voice: premium, clinical, non-surgical, root-cause. Avoid aggressive discount/rupee language; use benefit-led CTAs ("Book Assessment", phone-first).
