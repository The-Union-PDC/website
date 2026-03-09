---
allowed-tools: Bash(wc:*)
description: "Capture session lessons into LEARNINGS.md and optionally CLAUDE.md"
---

Modifies only `worklog/LEARNINGS.md` and optionally `CLAUDE.md`. Never modifies other files.

## Steps

1. **Gather the lesson:**
   - If the user described the lesson already, proceed with that
   - Otherwise ask: "What topic or lesson should we capture?"
   - Optionally review recent work in the conversation for insights

2. **Classify the lesson:**
   - **Pattern** — something that worked well, do it again
   - **Anti-pattern** — something that caused problems, avoid it
   - **Reusable Command** — useful bash one-liner or script snippet
   - **Template** — reusable format, handoff template, etc.

3. **Draft additions for `worklog/LEARNINGS.md`:**
   - Patterns → `## Patterns (do this)` with a `### Subheading`
   - Anti-patterns → `## Anti-patterns (avoid this)` with a `### Subheading`
   - Commands → `## Reusable Commands`
   - Templates → `## Templates`
   - Check for duplicates — update existing entries rather than adding new ones

4. **Check if it should also go to `CLAUDE.md`:**
   - YES if: data integrity rule, convention change, workflow change, frequent mistake
   - NO if: one-off observation, niche gotcha, nice-to-know
   - Most lessons stay in LEARNINGS.md only — CLAUDE.md is for the critical subset

5. **Present for review:**
   - Show the exact text that will be added to each file
   - Ask: "Approve these additions?" Do NOT write until the user confirms.

6. **Write on approval:**
   - Edit `worklog/LEARNINGS.md` — append to the appropriate section
   - Edit `CLAUDE.md` Lessons Learned section if applicable

## Output format

```
LESSON CAPTURE
==============

For worklog/LEARNINGS.md:
[exact text to add, with section heading]

For CLAUDE.md (if applicable):
[exact text to add under Lessons Learned]
— or —
No CLAUDE.md update needed.

Approve? (y/n)
```
