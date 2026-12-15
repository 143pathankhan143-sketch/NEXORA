# AI AGENT WORKFLOW — NEXORA

## 1. Operating model

Human owner = Creative Director and final approver.  
Orchestrator = Breaks work into tasks, assigns owners, checks dependencies, and integrates results.  
Specialist agents = Complete bounded tasks and report evidence.

AI agents may research, draft, code, test, and suggest improvements. They must not independently approve major creative, commercial, legal, or deployment decisions.

## 2. Proposed agent roles

### A. Orchestrator / Project Manager
Responsibilities:
- Read all project documents.
- Maintain task board and dependency order.
- Assign bounded tasks.
- Prevent overlapping file edits.
- Check that outputs meet acceptance criteria.
- Escalate ambiguous or high-impact decisions.

### B. Research Agent
Responsibilities:
- Find relevant award-winning agency and interactive references.
- Record source URLs and observed patterns.
- Distinguish verified facts from interpretation.
- Avoid copying distinctive design elements.
Output: `docs/research/REFERENCE_BOARD.md`

### C. Creative / UI Agent
Responsibilities:
- Create page storyboard and wireframes.
- Define layout hierarchy and content needs.
- Apply the approved design system.
- Check readability and conversion clarity.
Output: wireframes, component specs, and approved design notes.

### D. 3D / Asset Agent
Responsibilities:
- Research dragon asset options and licenses.
- Evaluate model topology, animation clips, texture sizes, and file weight.
- Prepare scene and animation requirements.
- Propose asset optimization.
Output: asset manifest, license notes, and scene specification.

### E. Frontend Agent
Responsibilities:
- Implement React components and responsive layouts.
- Follow architecture and design tokens.
- Keep semantic content in HTML.
- Avoid hardcoded invented business claims.
Output: code changes and build/test report.

### F. Motion Agent
Responsibilities:
- Implement approved GSAP timelines and interaction behavior.
- Coordinate with the 3D scene owner.
- Respect reduced motion and mobile behavior.
Output: animation implementation and motion QA report.

### G. QA / Accessibility Agent
Responsibilities:
- Test navigation, responsive layouts, keyboard access, forms, reduced motion, and fallback behavior.
- Identify reproducible defects.
- Verify that no essential content depends on 3D.
Output: prioritized QA report with steps to reproduce.

### H. Performance Agent
Responsibilities:
- Measure initial load, asset sizes, rendering cost, and device behavior.
- Profile on the actual development laptop and representative mobile device.
- Recommend evidence-based optimizations.
Output: performance report with before/after measurements.

### I. SEO / Content Agent
Responsibilities:
- Draft metadata and semantic content structure.
- Check headings, links, image alt text, and indexability.
- Flag missing or unverified business details.
Output: SEO checklist and content review.

## 3. Task ownership and concurrency

- One agent owns a file or clearly defined file group at a time.
- Parallelize research, copy drafting, and independent asset evaluation.
- Do not let two coding agents edit the same component simultaneously.
- Use feature branches for substantial parallel coding.
- Orchestrator reviews diffs before integration.
- Merge only after build and relevant tests pass.

## 4. Required task brief

Every agent task must include:
1. Task ID and title.
2. Goal and user/business reason.
3. Source documents to read.
4. Exact files or outputs allowed to change.
5. Explicit non-goals.
6. Constraints and locked decisions.
7. Acceptance criteria.
8. Validation commands/checks.
9. Reporting format.

## 5. Required completion report

Each agent must return:
- Summary of work.
- Files created/modified.
- Decisions made and rationale.
- Commands/checks run and results.
- Screenshots or evidence where relevant.
- Known issues and risks.
- Dependencies or blockers.
- Suggested next task.

An agent must say “not verified” when it has not actually run a check. Never claim a test passed without evidence.

## 6. Global guardrails

- Treat project documents as the source of truth.
- Do not fabricate client names, testimonials, awards, metrics, or case-study results.
- Do not use copyrighted assets without appropriate rights.
- Record asset source and license.
- Do not expose secrets in code, logs, screenshots, or reports.
- Do not install unnecessary packages.
- Do not rewrite unrelated files.
- Do not remove working features without approval.
- Do not deploy publicly without explicit owner approval.
- Do not change the locked creative direction without a proposal and approval.
- Do not optimize only for desktop.
- Do not sacrifice accessibility for animation.

## 7. Agent prompt template

Use this template when assigning a task:

```text
You are working on NEXORA. Read MASTER_PROJECT.md and the relevant specialist documents first.

TASK ID:
TASK TITLE:

GOAL:
[Describe the exact outcome.]

SOURCE DOCUMENTS:
[List exact files.]

ALLOWED FILES / OUTPUTS:
[List paths.]

NON-GOALS:
[List what must not be changed.]

LOCKED CONSTRAINTS:
- NEXORA uses a recurring signature dragon.
- Visual direction is futuristic and colorful.
- Keep content readable and usable without 3D.
- Respect responsive behavior and reduced motion.
- Do not invent clients, awards, metrics, or testimonials.
- Verify licenses for external assets.

ACCEPTANCE CRITERIA:
[Measurable checklist.]

VALIDATION:
[Commands, device checks, or review steps.]

REPORT:
Summarize changes, list files, report checks with evidence, disclose issues, and recommend the next task. Do not claim unrun checks passed.
```

## 8. Recommended execution order

1. Orchestrator reads and summarizes the project brief.
2. Research Agent creates reference board.
3. Creative/UI Agent produces storyboard and wireframes.
4. Owner approves creative direction and content hierarchy.
5. 3D Agent evaluates dragon asset routes and license options.
6. Technical lead validates stack and creates a small proof of concept.
7. Owner approves the technical/visual prototype.
8. Frontend and 3D implementation proceed in bounded tasks.
9. Motion Agent integrates coordinated timelines.
10. QA, Accessibility, Performance, and SEO agents review.
11. Owner approves final deployment.

## 9. Approval-required decisions

Always ask the owner before:
- Buying assets, subscriptions, or domains.
- Using an asset with unclear licensing.
- Publishing client work or private information.
- Changing the brand name, tagline, or creative direction.
- Adding a backend, analytics, tracking, or third-party form service.
- Sending messages or contacting customers.
- Deploying or replacing the live website.
- Making claims about awards, clients, performance, or business results.

## 10. Practical operating rule

Start with one orchestrator and one coding agent. Add specialist agents only when their task is independent and clearly scoped. More agents do not automatically mean faster or better work; integration and review remain essential.
