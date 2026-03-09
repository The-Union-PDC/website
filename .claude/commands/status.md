---
allowed-tools: Bash(wc:*), Bash(tail:*), Bash(head:*), Bash(ls:*), Bash(python3:*)
description: "Quick check — top priorities, last session, health score"
---

READ-ONLY. Fast, lightweight — no deep doc reading, no full analysis.

## Steps

1. **Top 3 priorities** — Read ONLY the "Priorities" or "Remaining" or "Next Steps" section from `worklog/PLAN.md`.

2. **Last session** — Read ONLY the last entry heading from `worklog/SESSION-LOG.md` (date + title, one line).

3. **Git status** — branch name, clean/dirty summary.

4. **Build check** — `npm run build` passes? (quick yes/no)

5. **Health score** — 3 quick checks (no deep analysis):
   - **Docs in sync?** — Is PLAN.md "Last updated" date recent (within 14 days)?
   - **Session log fresh?** — Is last SESSION-LOG.md entry from a recent session?
   - **Git clean?** — No uncommitted changes from a previous session?
   - Derive: HEALTHY (all pass) / NEEDS ATTENTION (1 issue) / CRITICAL (2+ issues)

## Output format

```
STATUS
======

Last session: [date] — [title]

What's next:
1. [priority]
2. [priority]
3. [priority]

Git: [branch] — [clean / N modified files]

Health: [HEALTHY / NEEDS ATTENTION / CRITICAL]
[one-line explanation if not HEALTHY]
```

Do NOT modify any files.
