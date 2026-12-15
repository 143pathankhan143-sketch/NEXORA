# NEXORA — Documentation Index

Navigation map for the NEXORA project package. Read in the order shown under
**Reading path**. Status tags: LOCKED (fixed), DEFAULT (recommended starting choice),
OPEN (not yet known — do not invent), OWNER APPROVAL REQUIRED.

## Reading path (recommended)

1. `README.md` (repo root) — project overview and status.
2. `docs/PROJECT_MASTER_PLAN.md` — objectives, locked decisions, 8-phase map.
3. `docs/MASTER_DECISION_REGISTER.md` — source of truth for every decision.
4. `docs/AI_AGENT_MASTER_INSTRUCTIONS.md` — how agents must operate.
5. `docs/PHASE_1_COMPLETION.md` — Phase 1 sign-off and handoffs.
6. The phase file for the current task (e.g. `docs/PHASE_2_DECISIONS.md`).

## Control documents

| File | Purpose |
|---|---|
| `PROJECT_MASTER_PLAN.md` | Master plan: objective, locked brand/experience decisions, tech defaults, phase map, truth rules. |
| `MASTER_DECISION_REGISTER.md` | Central decision register (brand, content, tech, device, AI workflow, phase statuses). |
| `MASTER_PROJECT.md` | Full project brief: identity, vision, objectives, audiences, IA, principles, scope, DoD. |
| `AI_AGENT_MASTER_INSTRUCTIONS.md` | Non-negotiable agent rules, task protocol, required prompt format. |
| `AI_AGENT_WORKFLOW.md` | Agent roles, ownership/concurrency, task & report templates, approval gates. |
| `complete phases/PHASE_1_COMPLETION.md` | Phase 1 completion record, acceptance checks, handoffs to later phases. |

## Phase decisions

| File | Phase | Main decisions | Status |
|---|---|---|---|
| `PHASE_1_DECISIONS.md` | 1 | Brand, tagline, dragon-led direction, palette, AI workflow | LOCKED |
| `PHASE_2_DECISIONS.md` | 2 | Reference research, journey, storyboard, motion rules | DEFAULT; owner review |
| `PHASE_3_DECISIONS.md` | 3 | Design tokens, responsive layouts, components | DEFAULT; owner review |
| `PHASE_4_DECISIONS.md` | 4 | Dragon asset source, model complexity, rendering strategy | OPEN until asset test |
| `PHASE_5_DECISIONS.md` | 5 | App structure, semantic content, sections, forms | COMPLETE — Gate 5 owner-approved |
| `PHASE_6_DECISIONS.md` | 6 | Scene choreography, pointer behavior, scroll motion, fallbacks | DEFAULT; owner review |
| `PHASE_7_DECISIONS.md` | 7 | Device matrix, accessibility, performance budgets, defect severity | DEFAULT; owner review |
| `PHASE_8_DECISIONS.md` | 8 | Hosting, domain, analytics, legal pages, award submission | OWNER APPROVAL REQUIRED |

## Specialist / reference documents

| File | Purpose |
|---|---|
| `CREATIVE_DIRECTION.md` | Dragon art direction, palette/lighting, environment, motion language, typography. |
| `DESIGN_SYSTEM.md` | v0.1 color tokens, typography scale, spacing, components, responsive + a11y rules. |
| `TECHNICAL_ARCHITECTURE.md` | Proposed stack, app/scene structure, rendering model, performance & fallback strategy. |

## Phase 2 research (complete — Gate 2)

| File | Purpose |
|---|---|
| `research/REFERENCE_BOARD.md` | 12 award-winning references, scorecard, patterns to adopt/avoid. |
| `research/STORYBOARD.md` | Visitor journey, desktop + mobile storyboard, dragon per-section role. |
| `research/CONTENT_INVENTORY.md` | Content inventory, motion/interaction map, fallback guardrails. |
| `research/ASSET_EVALUATION.md` | Dragon GLB candidate ("European Dragon", CC-BY-4.0): specs, license/attribution, animation mapping, risks. |

## Phase 3 design (complete — Gate 3)

| File | Purpose |
|---|---|
| `design/WIREFRAMES.md` | Desktop + mobile wireframes per section, dragon placement, a11y notes. |
| `design/COMPONENTS.md` | Component inventory with interaction states, DragonScene container, a11y checklist. |
| `design/tokens.css` | Canonical, implementable design tokens (color, type, spacing, radii, gradient). |

## Phase 4 prototype (complete — Gate 4 owner-approved)

| File | Purpose |
|---|---|
| `research/PHASE_4_PROTOTYPE.md` | Asset comparison, license register, prototype notes, perf baseline, fallback. |
| `src/scenes/DragonScene.tsx` | One canvas: adaptive DPR, FPS stats, scroll + idle. |
| `src/scenes/DragonModel.tsx` | GLB load, idle animation, scroll rotation, pointer parallax. |
| `src/scenes/SceneLighting.tsx` | Lights + offline RoomEnvironment IBL. |
| `src/App.tsx` | HTML content layer + WebGL/reduced-motion fallback. |

## Completed phase records

| File | Purpose |
|---|---|
| `complete phases/PHASE_1_COMPLETION.md` | Phase 1 sign-off and handoffs. |
| `complete phases/PHASE_2_COMPLETION.md` | Phase 2 completion (Gate 2) and handoffs. |
| `complete phases/PHASE_3_COMPLETION.md` | Phase 3 completion (Gate 3) and open items. |
| `complete phases/PHASE_4_COMPLETION.md` | Phase 4 prototype completion (Gate 4 owner-approved; Phase 5 approved). |
| `complete phases/PHASE_5_COMPLETION.md` | Phase 5 core build completion (Gate 5 owner-approved; real content C-03/C-06 open). |
| `complete phases/PHASE_6_COMPLETION.md` | Phase 6 choreography implementation complete; Gate 6 owner-approved. |
| `complete phases/PHASE_6_MOTION_FOLLOWUP.md` | Follow-up clip crossfades and stronger per-section dragon movement; device visual review pending. |
| `complete phases/PHASE_7_PROGRESS.md` | Phase 7 code-side QA progress; hardware review and Gate 7 still pending. |

## Per-phase limitations (what the agent cannot do)

Honest companion to each `PHASE_X_COMPLETION.md` — records what was NOT done in the
phase and what the AI agent is **genuinely unable** to do (hard limits), so nothing is implied
or fabricated. One file per phase.

| File | Phase | Scope |
|---|---|---|
| `complete phases/PHASE_1_LIMITATIONS.md` | 1 | Foundation limits (no real business facts, no award guarantee). |
| `complete phases/PHASE_2_LIMITATIONS.md` | 2 | Research limits (no real-device / user testing). |
| `complete phases/PHASE_3_LIMITATIONS.md` | 3 | Design limits (no final art, no on-device contrast check). |
| `complete phases/PHASE_4_LIMITATIONS.md` | 4 | Prototype limits (no GPU FPS, no bespoke model, no deploy). |
| `complete phases/PHASE_5_LIMITATIONS.md` | 5 | Build limits (no real content / deploy / FPS). |
| `complete phases/PHASE_6_LIMITATIONS.md` | 6 | Choreography limits (no real-device motion QA). |
| `complete phases/PHASE_7_LIMITATIONS.md` | 7 | QA limits (no hardware testing, no guaranteed 60fps). |
| `complete phases/PHASE_8_LIMITATIONS.md` | 8 | Launch limits (no deploy without host/domain/secrets). |

## Package manifest

`PACKAGE_CONTENTS.txt` (repo root) lists every file in the original
`NEXORA_Complete_Project_All_Phases.zip` bundle.
