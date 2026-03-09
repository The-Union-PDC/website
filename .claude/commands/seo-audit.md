---
description: "SEO audit — local SEO, bilingual content, schema, and technical checks for The Union Muay Thai website"
---

# /seo-audit - SEO Audit for The Union Muay Thai

Audit SEO compliance for: $ARGUMENTS

## Usage

```
/seo-audit                # Full site audit (single-page site)
/seo-audit --schema       # Schema markup focus
/seo-audit --local        # Local SEO focus
/seo-audit --bilingual    # Bilingual content parity check
```

**This is a single-page bilingual site (en/es-MX).** Default mode audits the full page. Use flags for focused checks.

## Context

Before auditing:
- Read `app/layout.tsx` for metadata and schema
- Read `app/page.tsx` for page structure
- Read `app/data/text_translations.ts` for all bilingual content
- Read `app/globals.css` for any SEO-relevant styles
- Check `public/` for sitemap.xml, robots.txt, manifest

## Workflow

### Step 1: Page Structure Inventory

Map all sections of the single-page site:
- Hero, About, Schedule, Location, Reviews, etc.
- Identify which components render each section
- Note the bilingual toggle mechanism

### Step 2: 5-Point Protocol (On-Page SEO)

Verify for both English AND Spanish versions:
1. [ ] **URL** — Clean, descriptive root URL; hreflang tags for language variants
2. [ ] **Title tag** — 50-60 characters, includes primary keyword, brand name; bilingual variants
3. [ ] **Meta description** — 150-160 characters, compelling, action-oriented; bilingual variants
4. [ ] **H1 heading** — One H1 per page, contains target keyword; bilingual variants
5. [ ] **First paragraph** — Target keyword appears naturally in opening content

**Primary keywords:** "Muay Thai gym [city]", "boxing gym [city]", bilingual equivalents

### Step 3: Local SEO (Critical for a Physical Gym)

- [ ] **Google Business Profile alignment** — NAP (Name, Address, Phone) consistent across site
- [ ] **LocalBusiness schema** (or SportsActivityLocation) with:
  - `name`, `address`, `telephone`, `openingHours`
  - `geo` (latitude/longitude)
  - `areaServed`, `priceRange`
  - `image`, `url`
- [ ] **Address visible** on the page (not just in schema)
- [ ] **Phone number** clickable (`tel:` link)
- [ ] **Map embed** or link to Google Maps
- [ ] **City/neighborhood keywords** in content naturally
- [ ] **Reviews/testimonials** displayed on site (social proof)

### Step 4: Bilingual SEO Parity

- [ ] **hreflang tags** — `<link rel="alternate" hreflang="en" />` and `<link rel="alternate" hreflang="es" />`
- [ ] **Translation completeness** — All `en` keys have `es-MX` counterparts and vice versa
- [ ] **Meta tags bilingual** — Title and description change with language toggle
- [ ] **Schema bilingual** — Schema reflects current language or includes both
- [ ] **Content quality** — Spanish content is natural (not machine-translated feel), culturally appropriate
- [ ] **URL strategy** — How language switching works (query param, cookie, path prefix?)

### Step 5: Heading Structure — Semantic Knowledge Tree

- [ ] **One H1** per page (main topic)
- [ ] **H2s** are primary sections supporting the H1
- [ ] **H3s** are subsections under each H2
- [ ] No heading level skips (H1 → H3 without H2)
- [ ] Headings create a logical, nested knowledge tree
- [ ] Keywords appear naturally in headings (both languages)

### Step 6: Technical SEO

- [ ] **Canonical URL:** Self-referencing canonical set correctly
- [ ] **Sitemap.xml** present with correct URL and lastModified
- [ ] **robots.txt** allows crawling of the page
- [ ] Images have descriptive alt text (bilingual where applicable)
- [ ] Images use Next.js `<Image>` component for optimization
- [ ] External images configured in `next.config.ts` (Google, TripAdvisor)
- [ ] Lazy loading on below-fold sections (via `next/dynamic`)
- [ ] Analytics tracking fires correctly
- [ ] Favicon and apple-touch-icon present

### Step 7: Schema Markup & Knowledge Graph

**Required schemas for a local gym website:**
- [ ] **LocalBusiness** (or GymOrFitnessCenter / SportsActivityLocation) — primary
- [ ] **Organization** — with `sameAs` for social profiles
- [ ] **WebSite** — with search action if applicable
- [ ] **FAQPage** — if FAQ section exists
- [ ] **Review/AggregateRating** — for testimonials section

**Checklist:**
- [ ] JSON-LD schema present and valid
- [ ] All required fields populated
- [ ] Organization `@id` referenced consistently
- [ ] JSON-LD has no syntax errors, proper `@context` and `@type`

### Step 8: Meta Tags & Open Graph

- [ ] `og:title`, `og:description`, `og:image`, `og:url` present
- [ ] Twitter Card tags present
- [ ] `og:image` is high-quality (1200x630px recommended)
- [ ] `og:locale` set for both `en_US` and `es_MX`
- [ ] Meta tags match visible page content

### Step 9: Image Optimization

- [ ] Descriptive, keyword-rich filenames (not `image1.png`)
- [ ] Alt text on all images (descriptive, bilingual where needed)
- [ ] Images sized appropriately (not oversized)
- [ ] Lazy loading on below-fold images
- [ ] Critical above-fold images preloaded
- [ ] External image domains configured in Next.js config

### Step 10: Performance & Core Web Vitals (Quick Check)

- [ ] No render-blocking resources
- [ ] Font loading strategy (preload critical fonts: Banditos, Teko, Inter)
- [ ] CSS animations use `transform`/`opacity` (GPU-accelerated)
- [ ] Client components minimized — only where interactivity needed

## Output Format

### SEO Audit: The Union Muay Thai Website

#### Results Summary

| Check | Status | Issues |
|-------|:------:|--------|
| 5-Point Protocol (en) | ?/5 | notes |
| 5-Point Protocol (es) | ?/5 | notes |
| Local SEO | ?/? | notes |
| Bilingual Parity | ?/? | notes |
| Headings | OK/ISSUE | notes |
| Schema | OK/ISSUE | notes |
| Technical SEO | ?/? | notes |
| OG/Social Tags | OK/ISSUE | notes |
| Images | OK/ISSUE | notes |

#### Issues Found

**Critical (blocks indexing/ranking):**
1. **Issue** — specific fix

**Warning (reduces SEO effectiveness):**
1. **Issue** — specific fix

**Local SEO Gaps:**
1. **Issue** — specific fix with expected local ranking impact

**Bilingual Gaps:**
1. **Issue** — specific fix

**Optimization Opportunities:**
1. **Suggestion** — expected impact

## Boundaries

**Will:** Systematically audit SEO compliance; verify metadata, schemas, bilingual parity, and local SEO signals; identify optimization opportunities
**Will Not:** Modify code without approval; assess keyword strategy; check live PageSpeed scores; verify Google Business Profile externally
