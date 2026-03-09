---
allowed-tools: Bash(wc:*), Bash(ls:*)
description: "Import structured context from Chat/Cowork into project docs"
---

Imports structured output from Claude Chat or Cowork sessions into project documents.

## Mode Selection

If `$ARGUMENTS` contains "research" → append to `worklog/RESEARCH.md` (Findings section).
If `$ARGUMENTS` contains "learnings" → append to `worklog/LEARNINGS.md`.
If `$ARGUMENTS` contains "context" → create `docs/imported-{date}.md`.
If `$ARGUMENTS` is empty → ask the user what type of content they're importing.

---

## Steps

1. **Determine import type** from `$ARGUMENTS` or ask the user.

2. **Prompt the user:** "Paste the structured output from Chat/Cowork below."

3. **Parse the pasted content:**
   - Look for `---` frontmatter block with `IMPORT_TYPE`, `PROJECT`, `DATE`, `SOURCE`
   - If no frontmatter → use the mode from step 1 and today's date
   - Extract the `## Summary` and `## Content` sections

4. **Route to the right file:**

   **research →** `worklog/RESEARCH.md`
   - If file exists → append each finding to the `## Findings` section
   - If file doesn't exist → create with content

   **learnings →** `worklog/LEARNINGS.md`
   - Append patterns to `## Patterns (do this)`
   - Append anti-patterns to `## Anti-patterns (avoid this)`
   - Check for duplicates before adding

   **context →** `docs/imported-{date}.md`
   - Create new file with the imported content
   - Add a header with source and date

5. **Show what was written and where** — list files modified, sections updated, line counts.

---

## Output format

```
IMPORT COMPLETE
===============

Type: [research / learnings / context]
Source: [chat / cowork / unknown]
Date: [date]

Written to:
- [file] — [section] — [N lines added]
```
