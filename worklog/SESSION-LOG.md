# The Union Muay Thai Website — Session Log

Format for each entry:

## Session N — Title (YYYY-MM-DD)

### Summary
(1-3 sentences)

### What was done
- (bulleted list)

### Key decisions
- (if any)

### Paused at
(what the next session should resume)

---

## Session 1 — Repo Migration, /es Route, Store Reskin (2026-03-30)

### Summary
Moved repo to The-Union-PDC GitHub org, added URL-based Spanish localization at /es with full SEO coverage, and reskinned the Store repo to match the main website's visual identity.

### What was done
- Moved repo from jefferson-g-sanchez/the-union-website to The-Union-PDC/Website
- Reconnected Vercel deployment to new org repo
- Added /es Spanish route with [lang] dynamic segment + proxy.ts
- Per-locale metadata (title, description, OG, twitter, hreflang, canonical)
- Sitemap updated with both / and /es + bidirectional hreflang + x-default
- Language toggle changed from client-side useState to Link-based navigation
- JSON-LD made locale-aware (inLanguage, WebPage.url)
- Fixed: dead fightCampCta key, footer copyright key mismatch, wwww typo in JSON-LD
- Cloned Store repo, reskinned: gold→muay-red, Bebas→Banditos, Barlow→Inter, added Teko
- Store: replaced placeholder U logo with actual favicon, updated naming/tagline
- Store: Teko "&" applied to all Banditos headings (matching hero pattern)
- Created backup branch: backup/2026-03-30-es-route-live
- Renamed repo from website to Website

### Key decisions
- Approach A ([lang] + proxy) chosen over explicit /es route (B) and middleware-only (C) — only approach that correctly sets <html lang> per locale
- proxy.ts used instead of middleware.ts (Next.js 16 deprecation)
- Rewrite / → /en in next.config.ts, redirect /en → / in proxy.ts
- Main website design takes precedence over Store's gold/Bebas theme (Jefferson owns brand)
- Language type stays as 'en' | 'es-MX' internally, URL slug is /es

### Paused at
- Store reskin changes are LOCAL ONLY (~/Projects/the-union/Store) — need commit + push
- Store needs cross-navigation with main site
- Store deployment to subdomain pending
- Worklog updates need committing to Website repo

---
