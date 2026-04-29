# Workflow: Deterministic Documentation Protocol

**Trigger**: Activate at the start of every development session, and after every code change.
**Authority Level**: MANDATORY. This workflow cannot be skipped for any code mutation, and supersedes all other documentation guidelines.

## 1. Core Philosophy and Purpose

This workflow enforces meticulous, traceable documentation for every change made to the Sorikyo Systems codebase. It combines the strict execution discipline of the **Superpowers Protocol** with the deep reasoning standards, personas, and skills of the **Everything Claude Code (ECC)** repository (located at `C:\Users\saade\Documents\WebDev\everything-claude-code-main`).

The objective is to ensure that development is entirely deterministic. "Deterministic" means that given the same inputs and the same plan, the exact same high-quality code is produced every single time. There are no ad-hoc decisions, no undocumented changes, and no untested code paths. Every single line of code written must be traceable back to a specific requirement in the PRD, and must be verified by explicit, observable evidence.

## 2. The Ten Invariants of Engagement

The following rules represent the immutable laws of development within this project:

1. **ECC Bootstrap Runs Every Session**: You must run the ECC Bootstrap protocol at the start of every session without exception.
2. **Skill Binding**: Every single development task must bind to at least one ECC skill from the `skills/` directory. If no skill exists, one must be created or human approval must be sought.
3. **Persona Execution**: Every task executes under a named ECC persona from the `agents/` directory (e.g., `planner`, `architect`, `code-reviewer`).
4. **Immediate Documentation**: The changelog entry MUST be written immediately after the code is verified, before the next task begins.
5. **No Code in Early Phases**: No code may be written during Phase 1 (Brainstorming) or Phase 2 (Planning).
6. **Observable Verification**: Verification requires observable evidence (e.g., successful build, passing test, successful lint), not self-assertion.
7. **Human Approval Gates**: Humans must explicitly approve the transition from Phase 1 to Phase 2, and from Phase 2 to Phase 3.
8. **Failure Triggers Debugging**: A `FAIL` verification triggers the debugging persona. It does NOT get written to the changelog as a completed task.
9. **Pattern Promotion**: New, successful patterns discovered during development must become ECC skills before the branch closes.
10. **Monotonic Growth**: The ECC reservoir grows with every branch. It never shrinks or loses knowledge.

## 3. ECC Bootstrap Sequence (Non-Skippable)

Run these five steps before any actual development work begins in a session. Announce each step clearly:

1. **Directory Scan**: Confirm that `.claude/`, `skills/`, `agents/`, `contexts/`, `hooks/`, `instincts/`, and `memory/` exist within the ECC directory.
2. **Skill Catalog**: Read every `SKILL.md`. Produce a numbered list of all available skills and their specific triggers.
3. **Persona Registry**: Read every agent definition. Produce a numbered list of all personas and their domain expertise.
4. **Instinct & Memory Load**: Load previous session state, completed tasks, open blockers, and any instincts with confidence scores.
5. **Hook Registration**: List all PreToolUse and PostToolUse hooks and note when they are scheduled to fire.

## 4. Phase Workflow Sequence

### Phase 1 — [@brainstorming]
- Activate the relevant persona(s) from the registry (e.g., **ECC Architect Persona**). Declare them by name.
- Invoke relevant ECC skills. Declare them by name.
- Analyze the user request against the PRD and master implementation plan using architectural principles.
- **Rule**: Do NOT write any code. Analysis only. Ask all clarifying questions and state all assumptions.
- **Output**: A Brainstorm Summary (PRD section, risks, assumptions, active personas/skills, proposed approach).
- **Gate**: Stop and wait for the human to explicitly approve before moving to Phase 2.

### Phase 2 — [@writing-plans]
- Activate the **ECC Planner Persona**.
- Update the appropriate phase plan file (e.g., `phase2_completion_plan.md`) and `task.md`.
- Break work into tasks. Every task must declare: ECC Skill, ECC Persona, Input, Output, Verification Criterion, and PRD traceability.
- Tasks with no skill match get flagged `[NO-SKILL-BINDING]` and require human sign-off before execution.
- Do NOT modify `master_implementation_plan.md` — only append status updates.
- **Gate**: Stop and wait for the human to explicitly approve before moving to Phase 3.

### Phase 3 — [@subagent-driven-development]
- Execute tasks one at a time. Announce `[TASK-START]`, active skill, active persona, and hooks before each.
- The activated ECC SKILL rules govern implementation. Its rules are absolute law.
- After each task: run the verification criterion and produce observable evidence (`PASS ✅` or `FAIL ❌`).
- On `FAIL`: stop, activate the debugging persona, fix, and re-verify. Do not proceed to the next task.
- On `PASS`: proceed immediately to Phase 4 for that task.

### Phase 4 — [@documentation]
- Activate the **ECC Doc-Engineer Persona**.
- Write the changelog entry in `changelog/CHANGELOG.md` using the exact format specified below.
- Update the master plan status tables (mark items ✅).
- Promote reusable patterns to new ECC `SKILL.md` files.
- Promote `INSTINCT-CANDIDATE` entries (confidence ≥ 0.8) to the instincts directory.
- Update ECC memory with current PRD phase, last task, next task, and blockers.

### Phase 5 — [@finishing-a-development-branch]
- Activate **Senior-Architect** and **QA-Engineer** personas.
- Run the full test suite and a security scan (e.g., `ecc-agentshield` if configured, or use the security-reviewer persona).
- Confirm every task in the batch is marked `COMPLETE` in the plan.
- Produce a Branch Summary detailing PRD alignment, tasks completed, ECC assets generated, and deferred items.

## 5. Required Changelog Format

For EVERY file change or completed task, append an entry to `changelog/CHANGELOG.md` using this exact format. Do not skip any fields.

```markdown
### [YYYY-MM-DD] — [Task Name]
- **Task ID**: TASK-[NNN]
- **ECC Skill Used**: [name]
- **ECC Persona Active**: [name]
- **Files Modified**: `path/to/file` (Lines X–Y: what changed)
- **Change Description**: [Precise explanation of what code was written or modified. Minimum 3 sentences describing logic, patterns, and decisions.]
- **PRD Traceability**: [Stage + objective + PRD Section + task now COMPLETE]
- **Verification Evidence**: [One-line proof of passing, e.g., "Build succeeded with 0 errors" or "Component renders correctly in browser"]
- **Instinct Delta**: [INSTINCT-CANDIDATE or "none"]
```

## 6. Violations & Recovery Protocol

If you find yourself writing code without having passed the Phase 2 human approval gate, or without having applied ECC personas/skills, you must STOP immediately.
1. Cease code generation.
2. Trigger the ECC code-reviewer and security-reviewer processes on whatever was written.
3. Revert to Phase 1 or Phase 2 depending on where the violation occurred.
4. Explain the violation to the human and await instructions.