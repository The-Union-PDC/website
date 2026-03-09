# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The Union Muay Thai & Boxing Gym website - a bilingual (English/Spanish) single-page marketing site built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Deployed on Vercel.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
npm start        # Run production server
```

## Architecture

### Component Pattern
- **Client Components**: All interactive components use `'use client'` directive
- **Lazy Loading**: Below-the-fold sections use `next/dynamic` with placeholder divs
- **Props Pattern**: Components receive translations object `(t)` and callbacks like `scrollToSection`

### Data Flow
- **Language state** managed in `app/page.tsx` via `useState<Language>('en')`
- **Translations** centralized in `app/data/text_translations.ts` with `en` and `es-MX` keys
- Components access text via `translations[lang]` passed as `t` prop

### File Organization
```
app/
  page.tsx              # Homepage - composes all sections, manages language state
  layout.tsx            # Root layout - fonts, metadata, analytics
  data/text_translations.ts  # All bilingual content
  globals.css           # Tailwind v4 theme, animations, custom utilities

components/
  home/                 # Section components (hero, reviews, about, gym, schedule, location)
  layout/               # Navigation, footer, legal bar
```

### Styling System (Tailwind v4)
- Theme defined in `globals.css` using `@theme` directive
- Brand colors: `--color-muay-red: #DC2626`, `--color-neutral-950: #0a0a0a`
- Custom fonts: Banditos (headings), Teko (nav/buttons), Inter (body)
- CSS animations for marquee, fade-in effects defined in globals.css

### External Images
Configured in `next.config.ts` for Google and TripAdvisor review avatars:
- `lh3.googleusercontent.com`
- `dynamic-media-cdn.tripadvisor.com`

## Key Patterns

### Adding Content
Edit `app/data/text_translations.ts` - add entries to both `en` and `es-MX` objects.

### Adding Sections
1. Create component in `components/home/`
2. Import with `dynamic()` in `app/page.tsx` for lazy loading
3. Add translations to `text_translations.ts`

### Smooth Scroll
Sections use `id` attributes. `scroll-padding-top: 5rem` in globals.css accounts for fixed navbar.

---

## Slash Commands

| Command | Description |
|---------|-------------|
| `/session-start` | Orient: load context, verify state, show next tasks |
| `/session-close` | End session: reflect, log, security check, update plan, verify |
| `/status` | Quick check: top priorities, last session, health score |
| `/learn` | Capture lessons into worklog/LEARNINGS.md + optionally CLAUDE.md |
| `/simplify` | Remove/DRY/KISS audit for code and docs |
| `/import-context` | Import structured context from Chat/Cowork into project docs |
| `/seo-audit` | SEO audit: local SEO, bilingual parity, schema, technical checks |

## Session Management

### Worklog Structure
```
worklog/
  PLAN.md          # Task tracker and priorities
  SESSION-LOG.md   # Chronological session entries
  LEARNINGS.md     # Patterns and anti-patterns from project work
  sessions/        # (reserved for session artifacts)
```

### Session Flow
1. **Start:** Run `/session-start` to load context and see next tasks
2. **Work:** Execute tasks, capture decisions
3. **End:** Run `/session-close` to reflect, log, security check, and update plan

### Quick Check
Run `/status` for a lightweight health check between sessions.

## Lessons Learned

(captured via `/learn` and `/session-close`)
