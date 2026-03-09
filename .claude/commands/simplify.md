---
allowed-tools: Bash(wc:*), Bash(ls:*)
description: "Audit code and docs for bloat, staleness, duplication, and over-engineering"
---

READ-ONLY command. Does not modify any files.

## Mode Selection

If `$ARGUMENTS` contains "code" or "components" → run Code Audit only.
If `$ARGUMENTS` contains "docs" → run Doc Audit only.
If `$ARGUMENTS` is empty → run both.

---

## Principles — apply in this order to every finding:

1. **REMOVE** — Can this be deleted entirely?
   Dead code, stale docs, empty placeholders, orphaned files.
   The best simplification is deletion.

2. **DRY** — Is this duplicated elsewhere?
   Identify the canonical home. Replace the duplicate with a pointer:
   `See [file.md] §[Section Name]`
   Priority targets: repeated translation keys, duplicated styles across components.

3. **KISS** — Is this over-complicated for its purpose?
   Abstractions for one-off work, configurable things with one value,
   multi-step processes that could be one step.

---

## Code Audit

### Scope
All files in `app/` and `components/`.

### Steps

1. **List components:** `ls -la components/home/ components/layout/`

2. **Read each component.** Analyze for:
   - **Over-engineering:** Unnecessary abstractions for a single-page site
   - **Duplication:** Repeated patterns across components (e.g., scroll handlers, translation access)
   - **Dead code:** Commented-out blocks, unused imports, unreachable branches
   - **Clarity:** Poor variable names, missing context, magic numbers/strings

3. **Translation audit:**
   - Unused translation keys in `app/data/text_translations.ts`
   - Missing translations (keys in `en` but not `es-MX` or vice versa)

4. **Cross-component analysis:**
   - Shared patterns that could be simplified
   - Inconsistent approaches to the same problem

---

## Doc Audit

### Scope
All project documentation:
- `CLAUDE.md`
- `worklog/PLAN.md`, `worklog/SESSION-LOG.md`, `worklog/LEARNINGS.md`

### Steps

1. **Check line counts** — Run `wc -l` on each file to baseline sizes.

2. **Analyze each doc for:**
   - **Stale content:** Completed tasks still in "Next Steps", outdated stats
   - **Redundancy:** Same information in multiple files
   - **Verbosity:** Sections that could be halved without losing meaning

3. **For each finding, identify:**
   - Which file is the canonical home for that information
   - What to trim, move, or consolidate
   - Expected line count reduction

---

## Output format

```
SIMPLIFY AUDIT (Remove / DRY / KISS)
=====================================

[Code Audit — if applicable]

Quick Wins (< 5 min each):
- [finding + file:line]

Medium (15-30 min):
- [finding + file:line]

Significant (1+ hr):
- [finding + scope]

[Doc Audit — if applicable]

REMOVE:
| File | What | Effort | Lines Saved |
(dead code, stale docs, orphaned files)

DRY:
| Duplicate Location | Canonical Source | Proposed Pointer | Effort | Lines Saved |
(content duplication across files)

KISS:
| File | What | Proposed Simplification | Effort |
(over-engineering, unnecessary complexity)
```

Effort tags: `quick (<5m)` / `medium (15-30m)` / `significant (1+hr)`

Do NOT make any changes — present proposals for user approval only.
