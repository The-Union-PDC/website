---
allowed-tools: Bash(wc:*), Bash(tail:*), Bash(head:*), Bash(ls:*), Bash(python3:*), Bash(git:*)
description: "End-of-session — reflect, learn, security check, update docs, verify"
---

This command modifies: `worklog/PLAN.md`, `worklog/SESSION-LOG.md`, `worklog/LEARNINGS.md`, and potentially `CLAUDE.md` and `MEMORY.md`.

## Phase 1: Reflect & Learn (runs /learn logic inline)

1. **Ask the user:**
   - "What were the key things accomplished this session?"
   - "Any lessons learned — things that worked well, things that were tricky, or patterns to remember?"
   - "Anything we should do differently next time?"

2. **Draft lesson additions** for `worklog/LEARNINGS.md`:
   - Patterns → `## Patterns (do this)` with a ### subheading
   - Anti-patterns → `## Anti-patterns (avoid this)` with a ### subheading
   - Check for duplicates — update existing entries rather than adding new ones
   - Show the exact text and ask for approval before writing

3. **If any lesson is critical** (data integrity rule, workflow change, frequent mistake):
   - Draft an addition to `CLAUDE.md` (Lessons Learned section)
   - Show and ask for approval

## Phase 2: Update Session Log

4. **Gather current state:**
   - `npm run build` — does the site still build?
   - `git diff --stat` for summary of changes
   - Note any new components created or modified this session

5. **Append to `worklog/SESSION-LOG.md`:**
   - Date and title
   - Summary (1-3 sentences)
   - What was done (bulleted list)
   - Key decisions (if any)
   - Paused at (what the next session should resume)

## Phase 3: Security, Privacy & Data Review

6. **Git hygiene:**
   - `git status` — identify staged/modified/untracked files
   - Check for sensitive files in staging: `.env*`, `credentials*`, `*.key`, `*.pem`
   - Verify `.env.local` is in `.gitignore`
   - Remind: stage specific files only, never `git add -A` or `git add .`

7. **Secrets scan:**
   - Scan modified/new files for patterns: API keys, tokens, passwords, connection strings
   - Check for hardcoded URLs with credentials, base64-encoded secrets

8. **Verdict:** CLEAR / REVIEW NEEDED (with specific items to address)

## Phase 4: Update Workplan

9. **Update `worklog/PLAN.md`:**
    - Move completed tasks from priorities/remaining to Completed table
    - Update priorities for next session
    - Update "Last updated" date

## Phase 5: Alignment Check

10. **Cross-check consistency:**
    - PLAN.md matches reality (completed tasks moved, counts accurate)
    - SESSION-LOG.md is fresh (new entry just added)
    - No stale tasks in PLAN.md priorities
    - Fix drift immediately (approve before writing)

11. **Update MEMORY.md if state changed materially:**
    - Check `~/.claude/projects/-Users-jeffersonsanchex/memory/MEMORY.md` for this project's section
    - Update if: stage changed, major milestone, new commands added, counts changed significantly
    - Do NOT update for minor session-specific details

## Phase 6: Verify

12. **Final check:**
    - `wc -l` on modified files to confirm writes succeeded
    - `git status` — show what changed
    - Remind user to commit if changes look good

## Output format

```
SESSION CLOSE
=============

Lessons Captured:
- [summary of what was added to LEARNINGS.md]
- CLAUDE.md updated? [yes — what changed / no]

Session Log:
- Entry added to SESSION-LOG.md

Security Check:
- Git hygiene: [CLEAR / items flagged]
- Secrets scan: [CLEAR / items flagged]
- Verdict: [CLEAR / REVIEW NEEDED]

Workplan Updated:
- Completed: [tasks moved]
- Next session: [top 3 priorities]

Alignment Check:
- [PASS / FIXED — details for each consistency check]

MEMORY.md: [CURRENT / UPDATED — what changed]

Updated Files:
- [list of files changed]

Reminder: commit changes if everything looks good.
```
