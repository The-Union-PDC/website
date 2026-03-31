# The Union Muay Thai Website — Plan

> Last updated: 2026-03-30
> PRD: ad-hoc — no PRD
> Current Gate: N/A

## Priorities

1. Store reskin polish + cross-navigation (store ↔ main site)
2. Deploy store to store.theunionmuaythaiboxing.com (Vercel + Medusa backend)
3. Product inventory — Mike connects merch via Medusa admin

## Active Tasks

| ID | Task | Priority | Owner | Status | Notes |
|----|------|----------|-------|--------|-------|
| T1 | Store cross-nav: link main site navbar to store subdomain | High | Jefferson | backlog | Both navbars need links |
| T2 | Store "Back to site" — logo/link from store to main domain | High | Jefferson | backlog | Users shouldn't feel stranded |
| T3 | Store design cohesion — match main site spacing/rhythm/footer | Medium | Jefferson | backlog | Should feel like same site |
| T4 | Deploy store to subdomain on Vercel | High | Jefferson | backlog | Needs domain + env vars |
| T5 | Medusa backend on Railway + PostgreSQL | High | Jefferson | backlog | Needed before products load |
| T6 | Product inventory from Mike | Medium | Mike | backlog | Via Medusa admin panel |
| T7 | Commit/push store reskin changes | High | Jefferson | backlog | Changes are local only |
| T8 | WhatsApp API setup (Meta Developer) | Low | Jefferson | backlog | Per JEFFERSON_BRIEFING.md |
| T9 | Union API deployment (Railway) | Low | Jefferson | backlog | Fingerprint bridge |

Statuses: `backlog` → `active` → `in-progress` → `done` (+ `blocked`)

## Coordination Rules

- Claim a task by writing your name/ID in Owner before starting
- Don't modify tasks owned by another actor
- Add discovered work to backlog, don't inject into active
- Non-competing tasks can run in parallel

## Completed

| Task | Session | Date |
|------|---------|------|
| Move repo to The-Union-PDC/Website | S1 | 2026-03-30 |
| Reconnect Vercel to new repo | S1 | 2026-03-30 |
| Add /es Spanish route with full SEO | S1 | 2026-03-30 |
| SEO audit (hreflang, metadata, schema) | S1 | 2026-03-30 |
| Store reskin: colors, fonts, logo, naming | S1 | 2026-03-30 |
| Rename repo to Website | S1 | 2026-03-30 |
| Backup branch: backup/2026-03-30-es-route-live | S1 | 2026-03-30 |

## Blockers / Open Questions

- Store Vercel deployment needs subdomain DNS setup (Namecheap)
- Medusa backend needs hosting (Railway free tier)
- Mike needs to provide merch inventory

## Self-Evaluation Checkpoint

> Run every 5 sessions.

- [ ] Still solving the right problem?
- [ ] Tasks crept outside scope?
- [ ] Priorities need reordering?
- [ ] Completed tasks moved to Completed table?
