# AI Visibility Monitoring Setup

## Overview
This document outlines the setup for monitoring OPTM Healthcare's visibility in AI search engines (Google AI Overviews, ChatGPT, Perplexity, Claude, Copilot).

## Current State
- **Traditional SEO**: Excellent (106/106 pages clean, 0 issues)
- **Schema Markup**: Comprehensive (Organization, MedicalBusiness, Dataset, FAQPage, Article, MedicalCondition, MedicalProcedure, VideoObject, ContactPage)
- **llms.txt**: Complete with structured sections for AI assistants
- **robots.txt**: All major AI crawlers allowed
- **OKF Bundle**: Generated at `/okf/index.md`

## AI Search Platforms to Monitor

| Platform | Bot Name | Citation Method |
|----------|----------|-----------------|
| Google AI Overviews | Google-Extended, Googlebot | Top-ranking pages + Knowledge Graph |
| ChatGPT (Search) | GPTBot, OAI-SearchBot, ChatGPT-User | Search results + browsing |
| Perplexity | PerplexityBot | Real-time search with citations |
| Claude | ClaudeBot, anthropic-ai | Brave Search index |
| Copilot | Bingbot | Bing index |

## Monitoring Tools Setup

### 1. Otterly AI (Recommended - Multi-platform)
```bash
# Sign up at https://otterly.ai
# Add domain: optmhealthcare.com
# Configure queries to track (see Priority Queries below)
# Set up weekly email reports
```

### 2. Peec AI (Alternative)
```bash
# Sign up at https://peec.ai
# Add domain and competitors
# Track: ChatGPT, Gemini, Perplexity, Claude, Copilot
```

### 3. ZipTie (Google AI Overview Focus)
```bash
# Sign up at https://ziptie.dev
# Focus on Google AI Overview presence
# Track brand mentions + sentiment
```

### 4. LLMrefs (Budget Option)
```bash
# Sign up at https://llmrefs.com
# Keyword → AI visibility mapping
# Good for specific query tracking
```

## Priority Queries to Monitor (Top 20)

### Core Commercial Queries
1. "non surgical knee osteoarthritis treatment India"
2. "best pain clinic Kolkata"
3. "AI biomarker pain diagnosis"
4. "avoid knee replacement surgery naturally"
5. "slipped disc treatment without surgery Kolkata"
6. "chronic back pain root cause treatment"
7. "frozen shoulder treatment without surgery"
8. "cervical spondylosis natural treatment"
9. "knee pain specialist Kolkata"
10. "back pain treatment Kolkata Gariahat"

### Informational / AI-Friendly Queries
11. "what is non surgical pain management"
12. "how does AI diagnosis work for pain"
13. "can knee osteoarthritis be reversed"
14. "best natural treatment for knee arthritis"
15. "phyto-molecular therapy for joint pain"
16. "BioMusculo Index muscle health assessment"
17. "60 biomarker blood test for pain"
18. "non surgical sciatica treatment"
19. "cartilage regeneration without surgery"
20. "Dr Apurba Ganguly pain management"

## Monitoring Schedule

| Frequency | Action |
|-----------|--------|
| **Daily** | Automated API checks via Otterly/Peec |
| **Weekly** | Manual spot-check top 5 queries on each platform |
| **Monthly** | Full 20-query audit + competitor comparison |
| **Quarterly** | Deep analysis + strategy adjustment |

## Key Metrics to Track

| Metric | Target | Measurement |
|--------|--------|-------------|
| **AI Overview Presence** | >80% for top 10 queries | Otterly/ZipTie |
| **Brand Citation Rate** | Top 3 cited sources | Peec AI |
| **Share of AI Voice** | >25% vs competitors | Otterly |
| **Citation Sentiment** | >90% positive | Manual review |
| **Source Page Attribution** | Homepage + 5 key pages | LLMrefs |

## Competitor Tracking
Monitor these competitors for AI citation gaps:
- Eshna Pain (eshnahealth.com)
- Dr. Amod Manocha (removemypain.com)
- Samobathi Pain (samobathi.com)
- Trinity Pain Clinic
- Pain Medics

## Action Triggers

| Trigger | Response |
|---------|----------|
| Citation rate drops >20% MoM | Audit content freshness, add new statistics |
| Competitor cited, OPTM not | Analyze competitor content structure, replicate patterns |
| New AI Overview for target query | Optimize page for that query's fan-out variants |
| Negative sentiment in citations | Address misinformation, add clarifying content |

## Integration with Existing Workflow

### Content Calendar Alignment
- Monthly blog posts target AI-friendly queries from monitoring
- Quarterly schema statistic updates (Dataset schema refresh)
- Semi-annual llms.txt review

### Technical SEO Sync
- Prerender pipeline already outputs clean JSON-LD
- Sitemap includes hreflang for all locales
- robots.txt allows all AI crawlers

## Reporting Template (Monthly)

```
# AI Visibility Report - [Month] [Year]

## Summary
- Overall AI Presence Score: X/100
- MoM Change: +X% / -X%
- Top Cited Pages: [list]

## Platform Breakdown
| Platform | Queries with AI Answer | OPTM Cited | Competitors Cited |
|----------|----------------------|------------|-------------------|
| Google AI Overview | X/20 | X | [names] |
| ChatGPT | X/20 | X | [names] |
| Perplexity | X/20 | X | [names] |
| Claude | X/20 | X | [names] |
| Copilot | X/20 | X | [names] |

## Top Opportunities
1. [Query] - Competitor cited, we're not
2. [Query] - New AI Overview appeared
3. [Query] - Our citation sentiment dropped

## Action Items
- [ ] Update [page] with new statistics
- [ ] Add FAQ schema for [query]
- [ ] Create comparison content for [competitor]
- [ ] Submit [new page] to indexing
```

## Budget Estimate (Annual)

| Tool | Tier | Cost |
|------|------|------|
| Otterly AI | Pro | $2,400/yr |
| Peec AI | Growth | $1,800/yr |
| ZipTie | Pro | $1,200/yr |
| **Total** | | **~$5,400/yr** |

## Next Steps

1. [ ] Sign up for Otterly AI (primary)
2. [ ] Configure 20 priority queries
3. [ ] Add 5 competitors
4. [ ] Set up weekly email alerts
5. [ ] Schedule first monthly audit (Week 1 of each month)
6. [ ] Create internal dashboard view (Notion/Google Sheets)
7. [ ] Train team on interpretation of AI citation data

## Success Criteria (6 Months)

- [ ] >80% AI Overview presence for top 10 commercial queries
- [ ] Top 3 cited source for >50% of priority queries
- [ ] 25%+ Share of AI Voice in "non-surgical pain management" cluster
- [ ] Zero negative sentiment citations
- [ ] All 5 key pages (homepage, /kolkata, /knee-osteoarthritis, /blog, /ai-powered-diagnosis) regularly cited