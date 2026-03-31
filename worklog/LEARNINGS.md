# The Union Muay Thai Website — Learnings

## Patterns (do this)

### Banditos "&" renders as horse-and-man glyph — use Teko for ampersands
The IFC Los Banditos font has a decorative "&" that looks like a horse/rider symbol. Whenever "&" appears in a Banditos heading, wrap it in `<span className="font-teko">&</span>`. This matches the hero.tsx pattern on the main site.

### Run explore-options before committing to an approach
For the /es localization, evaluating 3 approaches (dynamic segment + middleware, explicit /es route, middleware-only) revealed that Approach B had a structural flaw (<html lang> can't be set per-route without collapsing into Approach A). Would have hit this wall mid-implementation without the upfront analysis.

### proxy.ts replaces middleware.ts in Next.js 16
Next.js 16 deprecates the `middleware.ts` convention. Rename to `proxy.ts` and rename the exported function from `middleware()` to `proxy()`. Same API (NextRequest/NextResponse), same matcher config. Everything else identical.

### Root layout can't access [lang] params — use proxy header
In Next.js App Router, `app/layout.tsx` does NOT receive `params` from child dynamic segments like `[lang]`. To set `<html lang>` dynamically, have proxy.ts set an `x-locale` header, then read it in layout via `headers()`.

## Anti-patterns (avoid this)

### Don't use separate seoTranslations export — fold into existing translations
Initially planned a separate `seoTranslations` object. Simpler to add a `meta` key inside the existing `en` and `es-MX` translation objects. One less export, one less concept.

### Don't create i18n.ts config for 2 languages
A 10-line config file with types and validation was over-engineering for a 2-language site. A 2-line inline map in page.tsx (`{ en: 'en', es: 'es-MX' }`) is sufficient.

## Reusable Commands

```bash
# Verify hreflang tags
curl -s http://localhost:3000/ | grep -o 'rel="alternate[^>]*>'

# Verify html lang attribute
curl -s http://localhost:3000/ | grep -o '<html[^>]*>'

# Check JSON-LD inLanguage
curl -s http://localhost:3000/ | grep -o '"inLanguage":"[^"]*"'
```

## Templates

(none yet)
