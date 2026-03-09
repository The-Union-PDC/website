---
allowed-tools: Bash(wc:*), Bash(tail:*), Bash(head:*), Bash(ls:*), Bash(python3:*)
description: "Orient at session start — load full context, verify state, show next tasks"
---

READ-ONLY command. Do not modify any files.

## Steps

1. **Read context files:**
   - Read `worklog/PLAN.md` (full) — current stage, priorities, next tasks
   - Read `worklog/LEARNINGS.md` — patterns and anti-patterns for upcoming work
   - Read the **last 2-3 entries** from `worklog/SESSION-LOG.md` (not the full file)
   - Note: CLAUDE.md is auto-loaded — do not read it again

2. **Verify state:**
   - `npm run build` — does the site build cleanly?
   - Check translation coverage: compare `en` and `es-MX` key counts in `app/data/text_translations.ts`
   - Check for any TODO/FIXME comments in components

3. **Check for drift:**
   - `git status` — any uncommitted changes or untracked files?
   - Compare any counts/stats in PLAN.md against actual state
   - Flag any mismatches

4. **Format the report:**

```
SESSION START
=============

Context Loaded:
- PLAN.md: [line count] lines
- LEARNINGS.md: [line count] lines
- SESSION-LOG.md: last [N] entries read

State Check:
- Build: [pass / fail — details]
- Translation coverage: [en keys] / [es-MX keys]

Drift Check:
- Docs vs reality: [MATCH / MISMATCH — details]
- Git status: [clean / uncommitted changes]

Last 2-3 Sessions:
- [date] — [title] — [key outcomes]

Next Tasks: (from PLAN.md)
1. [priority]
2. [priority]
3. [priority]

Key Learnings to Remember:
- [relevant patterns from LEARNINGS.md for upcoming work]
```

Do NOT make any changes to files — this is a read-only orientation report.
