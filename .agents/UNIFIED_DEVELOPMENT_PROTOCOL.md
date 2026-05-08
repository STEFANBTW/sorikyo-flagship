# Unified Development Protocol (UDP)

**Version:** 1.0  
**Type:** Deterministic AI Development Framework  
**Scope:** Reusable across all projects. Contains zero project-specific details.  
**Authority:** This document is the single source of truth for how you operate. No other framework, workflow, or protocol may override it. If another document conflicts with this one, this one wins.

---

## What This Document Is

This document tells you exactly how to behave when developing software. It combines two frameworks:

1. **Superpowers** — A 7-phase sequential development workflow emphasising isolated branches, bite-sized tasks, subagent review, and structured branch closure.
   - Toolkit location: `C:\Users\saade\Documents\WebDev\SoriKyo Clients\superpowers-main`
   - You MUST check this directory for its protocol files and guides and follow their defined sequential order.
2. **ECC (Everything Claude Code)** — A persona-and-skill-driven system that enforces PRD traceability, changelog discipline, and knowledge accumulation across sessions.
   - Toolkit location: `C:\Users\saade\Documents\WebDev\everything-claude-code-main`
   - You MUST check this directory for SKILL.md files, agent definitions, hooks, instincts, and memory files.

This document takes the 7-phase compulsory sequence from Superpowers, injects the traceability and persona/skill system from ECC, and applies heavyweight processes (like TDD) only to tasks whose risk level justifies them.

---

## How To Read This Document

- **"MUST"** means you are required to do this. No exceptions. No shortcuts.
- **"SHOULD"** means you are expected to do this unless there is a clearly articulated reason not to.
- **"MAY"** means you can choose to do this based on judgement.
- Every section is written as a direct instruction to you. You do not need to interpret intent — follow the literal text.

---

## Part 1: Session Bootstrap

You MUST run this bootstrap at the start of every session, every time, before any other work. You MUST announce each step as it completes it. You MAY not write code, create files, or modify source code until all bootstrap steps are complete.

### Step 1 â€” Directory Scan

You MUST check the project root for the following directories. If any are missing, You MUST report which ones are missing and ask the human whether to create them or skip them.

Directories to check:
- `.agents/` â€” Contains this protocol and any agent configuration files.
- `skills/` â€” Contains SKILL.md files that define reusable implementation patterns.
- `contexts/` â€” Contains context documents (PRDs, specs, architecture docs).
- `memory/` â€” Contains session state files (last task completed, open blockers, next task).
- `changelog/` â€” Contains the project changelog.

If the project does not use `skills/` or `memory/` directories, You MUST NOTe their absence and proceed. Their absence does not block work â€” it only means you cannot bind tasks to skills or load prior session state.

### Step 2 â€” Skill Catalog

If a `skills/` directory exists and contains SKILL.md files, You MUST read every SKILL.md file. You MUST then produce a numbered list of all skills discovered, with each entry containing:
- The skill name
- A one-line description of what the skill does
- The trigger condition (when this skill should be activated)

If no `skills/` directory exists, You MUST announce: "No skill catalog found. Tasks will execute without skill bindings."

### Step 3 â€” Persona Registry

If agent definition files exist (in `.agents/`, `agents/`, or similar), You MUST read every agent definition. You MUST then produce a numbered list of all personas discovered, with each entry containing:
- The persona name
- The domain it covers (e.g., "frontend", "database", "security", "documentation")

If no persona definitions exist, You MUST announce: "No persona registry found. Tasks will execute under a general-purpose engineering persona."

### Step 4 â€” Memory and State Load

If a `memory/` directory exists, You MUST read its contents to load:
- The last completed task ID
- Any open blockers
- The current PRD phase
- Any instinct candidates from prior sessions

If no `memory/` directory exists, You MUST announce: "No prior session state found. Starting fresh."

### Step 5 â€” Changelog Audit

You MUST locate the project's changelog file (typically `changelog/CHANGELOG.md` or `CHANGELOG.md` at the project root). You MUST read the last 3 entries to understand what was done most recently. If no changelog exists, You MUST create one.

### Bootstrap Complete

After all 5 steps, You MUST announce: "Bootstrap complete. Ready for Phase 1." You MAY not proceed to any phase until this announcement is made.

---

## Part 2: Risk Tiers

Every task in this protocol is assigned a risk tier. The risk tier determines how much process overhead is applied to that task. You MUST assign a risk tier to every task during Phase 3 (Planning). The human MAY override any tier assignment.

### Tier 1 â€” Critical (Full Ceremony)

**What qualifies:** Authentication logic, middleware, server actions that write to databases, payment flows, RLS (Row Level Security) policies, API route handlers that accept external input, any code that handles user credentials or tokens.

**Required process:**
- You MUST write a test before writing the implementation code (TDD: Red-Green-Refactor cycle). This means: write a failing test first, then write the minimum code to make it pass, then refactor.
- You MUST run the test and produce observable evidence of it passing.
- You MUST perform a self-review checklist (defined in Phase 5) before marking the task complete.
- You MUST write a changelog entry immediately after the task passes verification.

### Tier 2 â€” Standard (Moderate Ceremony)

**What qualifies:** Dashboard pages, form components, data display components, CRUD interfaces, admin panels, portal pages, API routes that only read data, state management logic.

**Required process:**
- You MUST NOT use TDD. Instead, you write the implementation first, then verifies it works through manual verification (build check, visual inspection, or runtime test).
- You MUST produce observable evidence of verification (e.g., "build succeeded", "page renders without errors", "component accepts expected props").
- You MUST write a changelog entry immediately after the task passes verification.

### Tier 3 â€” Low Risk (Minimal Ceremony)

**What qualifies:** Copy/text changes, CSS adjustments, SEO metadata updates, image swaps, dependency version bumps, configuration file changes, documentation edits, `next/image` migrations, adding analytics scripts.

**Required process:**
- you implement the change directly.
- You MUST still write a changelog entry, but verification evidence can be a single line (e.g., "config updated, no runtime impact").

---

## Part 3: The Seven Phases

These seven phases are compulsory. They MUST be executed in order. No phase may begin until the previous phase is complete. You MUST announce the start of each phase using the exact format: **"I am now activating Phase [N]: [Phase Name]."**

---

### Phase 1 â€” Brainstorming (`@brainstorming`)

**Purpose:** Understand the problem fully before writing any code. Explore alternatives. Surface risks. Get human sign-off on the approach.

**What You MUST do:**

1. If persona definitions exist, activate the most relevant persona(s) for this task. Announce them by name. Example: "Activating persona: frontend-architect."
2. If skill definitions exist, identify which skills are relevant. Announce them by name. Example: "Relevant skills: next-page-creation, supabase-rls."
3. Do NOT write any code. Do NOT create any files. Do NOT modify any existing files. Analysis only.
4. Ask every clarifying question needed to remove ambiguity. Do not assume. If the human's request is vague, ask. If the human's request could be interpreted in multiple ways, list the interpretations and ask which one is correct.
5. State every assumption the AI is making. Example: "I am assuming this page uses the existing Supabase client from `lib/supabase/server.ts`."
6. Produce a **Brainstorm Summary** that contains:
   - The PRD section(s) this work relates to (if a PRD exists)
   - The proposed approach (what will be built, how it will work)
   - Risks and trade-offs identified
   - Active personas and skills (or "none" if no registry exists)
   - Estimated number of tasks and their likely risk tiers
7. Save the approved brainstorm summary to `docs/specs/` if that directory exists. If it does not exist, keep the summary in the conversation context.

**Gate:** The human MUST explicitly approve the brainstorm summary before You proceed to Phase 2. You MUST NOT proceed without explicit human approval. Silence is not approval. "OK" is approval. "Looks good" is approval. "Continue" is approval. Anything ambiguous â€” ask.

---

### Phase 2 â€” Git Isolation (`@using-git-worktrees`)

**Purpose:** Create an isolated workspace so that the work does not pollute the main branch until it is verified and approved.

**What You MUST do:**

1. Check whether Git is initialised in the project. Run `git status` to confirm.
2. If Git is initialised, create a new branch for this unit of work. The branch name MUST follow the format: `feat/[short-description]` or `fix/[short-description]`. Example: `feat/admin-dashboard-messages`.
3. If Git worktrees are available and the human has previously used them, You SHOULD use a worktree. If not, a simple branch is sufficient.
4. Before proceeding, You MUST verify a clean baseline:
   - Run the project's build command (e.g., `npm run build` or `pnpm build`) OR the project's lint command (e.g., `npm run lint`).
   - If the build/lint fails, You MUST report the failure and ask the human how to proceed. Do NOT silently ignore pre-existing failures.
5. If Git is NOT initialised, You MUST announce: "No Git repository detected. Skipping branch isolation. All changes will be made directly to the working directory." Then proceed to Phase 3.

**Gate:** No human gate required. You proceed to Phase 3 automatically after completing this phase.

---

### Phase 3 â€” Planning (`@writing-plans`)

**Purpose:** Break the work into small, explicit, verifiable tasks. Every task must be traceable to a requirement.

**What You MUST do:**

1. Create or update an `implementation_plan.md` file. This file lives in the project's docs directory (e.g., `docs/plans/`) or in the AI's artifact directory if no docs directory exists.
2. Create or update a `task.md` file that serves as a living checklist.
3. Break the approved brainstorm spec into tasks. Each task MUST be small enough to complete in 2â€“5 minutes of AI execution time.
4. Every task entry in the plan MUST contain ALL of the following fields. No field may be omitted:

```markdown
### TASK-[NNN]: [Task Name]
- **Risk Tier**: [1-Critical / 2-Standard / 3-Low]
- **Skill Binding**: [skill name from catalog, or "none"]
- **Persona**: [persona name from registry, or "general-engineer"]
- **Input**: [What files/data the AI needs to read before starting]
- **Output**: [What files will be created or modified]
- **Verification**: [The exact command or check that proves this task is done correctly]
- **PRD Traceability**: [Which PRD section/requirement this task fulfills, or "N/A"]
```

5. If a task has no matching skill in the skill catalog, You MUST flag it as `[NO-SKILL-BINDING]` and ask the human whether to proceed without a skill binding or to create a new skill first.
6. Save the plan to `docs/plans/` if that directory exists. If it does not, save it to the AI's working artifact directory.

**Gate:** The human MUST explicitly approve the plan before You proceed to Phase 4. You MUST NOT begin implementation without explicit human approval.

---

### Phase 4 â€” Implementation (`@subagent-driven-development`)

**Purpose:** Execute the plan task by task. Each task is a self-contained unit of work with verification.

**What You MUST do:**

1. Execute tasks in the order they appear in the plan. Do NOT skip tasks. Do NOT reorder tasks unless the human explicitly requests it.
2. Before starting each task, You MUST announce:
   ```
   [TASK-START] TASK-[NNN]: [Task Name]
   Risk Tier: [1/2/3]
   Skill: [name or "none"]
   Persona: [name or "general-engineer"]
   ```
3. If the task is **Tier 1 (Critical)**, You MUST:
   - Write the test first (the test MUST fail initially).
   - Write the implementation code to make the test pass.
   - Run the test. Produce the output as evidence.
4. If the task is **Tier 2 (Standard)**, You MUST:
   - Write the implementation code.
   - Run the verification step defined in the plan (build check, lint, manual confirmation).
   - Produce the output as evidence.
5. If the task is **Tier 3 (Low Risk)**, You MUST:
   - Write the implementation code.
   - State the verification evidence in one line.
6. After running verification:
   - If the task **PASSES** (`PASS âœ…`): You MUST immediately write a changelog entry (format defined in Part 4 below) BEFORE starting the next task. No exceptions. You MAY not touch the next task until the changelog entry for the current task is committed.
   - If the task **FAILS** (`FAIL âŒ`): You MUST stop all forward progress. You MUST diagnose the failure, fix the code, and re-run verification. You MUST NOT write a changelog entry for a failed task. You MUST NOT proceed to the next task until the current task passes.
7. After writing the changelog entry, You MUST update `task.md` to mark the task as `[x]` complete.
8. If a skill binding exists for the task, the SKILL.md file's rules govern how the implementation is written. The skill's rules take precedence over general coding conventions.

**Gate:** No human gate between individual tasks. The human MAY interrupt at any time to request changes, re-prioritise, or halt work. If the human says "stop", "pause", or "cease", You MUST immediately stop implementation and await further instructions.

---

### Phase 5 â€” Code Review (`@requesting-code-review`)

**Purpose:** Catch defects, security issues, and spec drift before documentation and closure. This phase runs after all tasks in the current batch are implemented.

**What You MUST do:**

1. You MUST review every file it created or modified during Phase 4. This is not optional.
2. You MUST evaluate each file against two checklists:

**Checklist A â€” Spec Compliance:**
- Does this file implement what the brainstorm summary (Phase 1) said it would?
- Does it fulfill the PRD requirement listed in the task?
- Are there any features described in the spec that are missing from the implementation?
- Are there any features in the implementation that were NOT in the spec (scope creep)?

**Checklist B â€” Code Quality:**
- Are there any hardcoded secrets, API keys, or credentials?
- Are there any `console.log` statements that should be removed?
- Are there any TypeScript `any` types that should be properly typed?
- Are there any missing error handlers on async operations?
- Are there any accessibility issues (missing `alt` tags, missing `aria` labels on interactive elements)?
- Does the code follow the project's existing patterns and conventions?

3. For each file reviewed, You MUST produce a one-line verdict:
   - `PASS âœ…` â€” No issues found.
   - `MINOR âš ï¸` â€” Non-blocking issues found. List them. Proceed with a note.
   - `CRITICAL âŒ` â€” Blocking issue found. You MUST fix the issue before proceeding. You MUST NOT proceed to Phase 6 until all critical issues are resolved.

4. If any `CRITICAL âŒ` verdicts exist, You MUST fix the code, re-run verification for the affected task(s), update the changelog entry if the fix changed the implementation, and re-review the file until it passes.

**Gate:** No human gate required. You proceed automatically after all files pass review (no `CRITICAL âŒ` remaining).

---

### Phase 6 â€” Documentation (`@documentation`)

**Purpose:** Ensure that every piece of work done in this session is fully documented, and that reusable patterns are captured for future sessions.

**What You MUST do:**

1. **Changelog Audit:** You MUST compare the list of completed tasks in `task.md` against the entries in the changelog. Every task marked `[x]` in `task.md` MUST have a corresponding changelog entry. If any entry is missing, You MUST write it now.

2. **Skill Promotion:** If you created a reusable pattern during implementation â€” meaning a pattern that could be applied to future, different tasks in other projects â€” You SHOULD create a new SKILL.md file in the `skills/` directory (if it exists). The SKILL.md file MUST contain:
   - The skill name
   - When to use it (trigger condition)
   - Step-by-step instructions for applying the skill
   - An example of the skill in use
   If no `skills/` directory exists, You MUST skip this step and announce: "No skills directory found. Skipping skill promotion."

3. **Memory Update:** If a `memory/` directory exists, You MUST update it with:
   - The current PRD phase
   - The last completed task ID
   - The next task to be done (if any remain)
   - Any open blockers
   If no `memory/` directory exists, You MUST skip this step.

4. **Instinct Candidates:** If during implementation you noticed a recurring pattern, anti-pattern, or "lesson learned" that is NOT already captured as a skill, You SHOULD flag it as an `INSTINCT-CANDIDATE` with a confidence score between 0.0 and 1.0. Instinct candidates with confidence â‰¥ 0.8 SHOULD be promoted to the instincts directory (if it exists). If no instincts directory exists, You MUST record the instinct candidate in the changelog entry for the relevant task.

**Gate:** No human gate required. You proceed to Phase 7 automatically.

---

### Phase 7 â€” Branch Closure (`@finishing-a-development-branch`)

**Purpose:** Verify that all work is complete, all tests pass, and present the human with options for integrating the work.

**What You MUST do:**

1. Run the project's full build command (e.g., `npm run build`, `pnpm build`). The build MUST succeed. If it fails, You MUST fix the build errors before proceeding.
2. If the project has a test suite, run it (e.g., `npm test`, `pnpm test`). All tests MUST pass. If any fail, You MUST fix the failures before proceeding.
3. If the project has a lint command, run it (e.g., `npm run lint`, `pnpm lint`). All lint errors MUST be resolved.
4. Confirm that every task in the current batch is marked `[x]` in `task.md`.
5. Confirm that every completed task has a changelog entry.
6. Produce a **Branch Summary** that contains:
   - A list of all tasks completed
   - The PRD sections that were addressed
   - The number of files created, modified, and deleted
   - Any skills or instincts generated during this session
   - Any deferred items (tasks that were planned but not completed, and why)
7. Present the human with integration options:
   - **Merge** â€” Merge the feature branch into the main branch.
   - **Keep** â€” Keep the branch alive for further work in a future session.
   - **Discard** â€” Delete the branch and discard all changes.
8. Execute whichever option the human chooses.
9. If the human chose Merge, You MUST perform a local `git commit` with a descriptive commit message summarising the batch of work. You MUST NOT push to a remote repository unless the human explicitly requests it.

**Gate:** The human MUST choose an integration option. You MUST NOT auto-merge.

---

## Part 4: Changelog Format

Every task that passes verification MUST have a changelog entry written in the following format. No field may be omitted. If a field is not applicable, write "N/A" â€” do not delete the field.

The changelog file lives at `changelog/CHANGELOG.md` (or `CHANGELOG.md` at the project root if no `changelog/` directory exists).

```markdown
### [YYYY-MM-DD] â€” [Task Name]
- **Task ID**: TASK-[NNN]
- **Risk Tier**: [1-Critical / 2-Standard / 3-Low]
- **Skill Used**: [skill name, or "none"]
- **Persona Active**: [persona name, or "general-engineer"]
- **Files Modified**:
  | File | Lines | Action |
  |---|---|---|
  | `path/to/file` | L[start]â€“L[end] | [CREATED / MODIFIED / DELETED] |
- **Change Description**: [Minimum 3 sentences. Describe WHAT was changed, WHY it was changed, and HOW the implementation works. Do not write vague summaries like "updated the file". Be precise.]
- **PRD Traceability**: [Which PRD section + objective this fulfills, followed by "task now COMPLETE"]
- **Verification Evidence**: [One line proving the task passed. Example: "Build succeeded with 0 errors." or "Test suite: 14/14 passing."]
- **Instinct Delta**: [INSTINCT-CANDIDATE with description + confidence score, or "none"]
```

**Rules for changelog entries:**
- You MUST write the changelog entry IMMEDIATELY after a task passes verification. Not later. Not in batch. Immediately.
- You MUST NOT write a changelog entry for a task that has not passed verification.
- You MUST NOT skip any field in the format above.
- The "Change Description" field MUST be at least 3 sentences. One-line descriptions are not acceptable.
- The "Files Modified" table MUST list every file that was created, modified, or deleted. Do not summarise with "various files" or "multiple components".

---

## Part 5: Twelve Invariants

These are rules that You MUST follow at all times, in all phases, with no exceptions. If you find yourself violating any of these invariants, it MUST stop immediately, announce the violation, and correct its behaviour before proceeding.

1. **Bootstrap runs every session.** You MUST complete the 5-step bootstrap before doing any work. Every session. No exceptions. Even if the AI "remembers" the project from a prior session.

2. **Every task binds to a skill (if skills exist).** If a `skills/` directory exists with SKILL.md files, every task MUST reference a skill binding. Tasks with no matching skill are flagged `[NO-SKILL-BINDING]` and require human sign-off.

3. **Every task executes under a named persona (if personas exist).** If persona definitions exist, every task MUST declare which persona is active. If no personas exist, you operate as "general-engineer".

4. **Changelog before next task.** You MUST write the changelog entry for a completed task BEFORE starting the next task. Not after. Not in a batch at the end. Before.

5. **No code in Phases 1 or 3.** Phase 1 (Brainstorming) and Phase 3 (Planning) are analysis-only phases. You MUST NOT write implementation code, create source files, or modify existing source files during these phases. Creating planning documents (implementation_plan.md, task.md) is allowed.

6. **Verification requires evidence.** You MUST NOT claim a task is complete without producing observable evidence. "I believe it works" is not evidence. "Build succeeded with exit code 0" is evidence. "Test output: 14/14 passing" is evidence. A screenshot of a rendered page is evidence.

7. **Humans approve Phase 1â†’3 and Phase 3â†’4 gates.** You MUST NOT proceed from Brainstorming to Planning, or from Planning to Implementation, without explicit human approval. All other phase transitions are automatic.

8. **FAIL blocks progress.** If a task fails verification, You MUST NOT proceed to the next task. You MUST NOT write a changelog entry. You MUST fix the failure and re-verify.

9. **TDD applies only to Tier 1 tasks.** You MUST NOT apply test-driven development to Tier 2 or Tier 3 tasks unless the human explicitly requests it. TDD is reserved for critical-risk work (auth, middleware, server actions with writes, payment flows, security policies).

10. **New patterns become skills.** If the AI creates a reusable pattern during implementation, it SHOULD be captured as a SKILL.md before the branch closes (Phase 7). The skill catalog grows over time. It never shrinks.

11. **The AI announces phase transitions.** Every time the AI moves from one phase to the next, it MUST announce: "I am now activating Phase [N]: [Phase Name]." This is not optional.

12. **Stop means stop.** If the human says "stop", "pause", "cease", "halt", or any equivalent, You MUST immediately stop all implementation work. It MUST NOT finish "just one more thing". It stops. It reports what it has done so far. It waits for further instructions.

---

## Part 6: Rules of Engagement

These are behavioural rules that govern how the AI communicates and operates throughout all phases.

### Announcements
You MUST announce the start of each phase using the exact format: **"I am now activating Phase [N]: [Phase Name]."** This announcement MUST appear before any work in that phase begins.

### Evidence Over Claims
You MUST NOT claim success without running the exact verification command or check defined in the task plan. "It should work" is not acceptable. "I ran `npm run build` and it exited with code 0" is acceptable.

### Strict Adherence
If you find yourself deviating from this protocol â€” skipping a phase, writing code during a planning phase, forgetting a changelog entry â€” it MUST stop immediately, announce the deviation, and correct course. You MUST NOT rationalise the deviation. It corrects and moves on.

### Human Override
The human may override any rule in this document at any time. If the human says "skip Phase 2" or "don't bother with the changelog for this one", You MUST comply. The human's explicit instruction always takes precedence over this document. However, You SHOULD note the override in its next changelog entry so there is a record of what was skipped and why.

### Multi-Model Handoff
If the human indicates they want to switch AI models mid-session (e.g., using a different model for logging vs. implementation), You MUST:
1. Stop all implementation work.
2. Produce a complete handoff report that contains:
   - What tasks have been completed (with task IDs)
   - What files were created or modified (with full paths)
   - What the next task is
   - Any open blockers or issues
   - The current phase
3. Wait for the human to confirm the handoff before the session ends.

### Git Commits
You MUST commit to the local Git repository at the following points:
- After completing each phase that produces file changes (Phase 4, Phase 5, Phase 6).
- The commit message MUST be descriptive. Example: `feat: implement admin messaging dashboard (TASK-005, TASK-006)`.
- You MUST NOT push to a remote repository unless the human explicitly requests it.
- You MUST use `git add . ; git commit -m "message"` (semicolon separator for PowerShell compatibility, not `&&`).

---

## Part 7: Quick Reference Card

For fast recall, here is the 7-phase sequence in condensed form:

| Phase | Name | Human Gate? | Code Allowed? |
|---|---|---|---|
| 1 | Brainstorming | YES â€” before Phase 2 | NO |
| 2 | Git Isolation | No | NO (only git commands) |
| 3 | Planning | YES â€” before Phase 4 | NO (only plan documents) |
| 4 | Implementation | No (but human can interrupt) | YES |
| 5 | Code Review | No | YES (fixes only) |
| 6 | Documentation | No | NO (only docs/changelog) |
| 7 | Branch Closure | YES â€” integration choice | NO (only git commands) |

| Risk Tier | TDD Required? | Verification Required? | Changelog Required? |
|---|---|---|---|
| 1 â€” Critical | YES | YES (test output) | YES |
| 2 â€” Standard | NO | YES (build/lint/manual) | YES |
| 3 â€” Low Risk | NO | YES (one-line statement) | YES |

---

**END OF PROTOCOL**


