# NEXORA

**Beyond Digital. Beyond Ordinary.**

NEXORA is a planned premium digital-agency website built around a single, recurring
futuristic 3D dragon. The target is Awwwards / FWA-level craft, developed with an
AI-agent-assisted, human-directed workflow. This repository currently holds the
**Phase 1 project package** — the brand, creative direction, design system, technical
architecture, decision register, and the 8-phase plan. No application code has been
written yet.

## Status

| Item | State |
|---|---|
| Phase 1 — Foundation & creative direction | ✅ Complete (Gate 1) |
| Phase 2 — Research & experience strategy | ✅ Complete (Gate 2) |
| Phase 3 — Design system & wireframes | ✅ Complete (Gate 3) |
| Phase 4–8 | ⏳ Planned |

## Repository structure

```
.
├── README.md                  # This file
├── PACKAGE_CONTENTS.txt       # Manifest of the original project package
├── NEXORA_Complete_Project_All_Phases.zip   # Original packaged bundle (source of docs/)
└── docs/                      # Extracted project documentation
    ├── PROJECT_MASTER_PLAN.md          # Start here: objectives, locked decisions, phase map
    ├── MASTER_DECISION_REGISTER.md     # Source of truth for all decisions (LOCKED/DEFAULT/OPEN)
    ├── MASTER_PROJECT.md              # Full project brief
    ├── CREATIVE_DIRECTION.md          # Dragon art direction, palette, motion language
    ├── DESIGN_SYSTEM.md               # Color tokens, typography, spacing, components
    ├── TECHNICAL_ARCHITECTURE.md      # Proposed stack, app structure, rendering & perf strategy
    ├── AI_AGENT_MASTER_INSTRUCTIONS.md
    ├── AI_AGENT_WORKFLOW.md           # Roles, ownership, task & report templates
    ├── PHASE_1_DECISIONS.md … PHASE_8_DECISIONS.md
    └── README.md                      # In-package README
```

## Where to start

Full navigation: see [`docs/INDEX.md`](docs/INDEX.md). Phase 1 sign-off:
[`docs/complete phases/PHASE_1_COMPLETION.md`](docs/complete%20phases/PHASE_1_COMPLETION.md).

1. `docs/PROJECT_MASTER_PLAN.md`
2. `docs/MASTER_DECISION_REGISTER.md`
3. `docs/AI_AGENT_MASTER_INSTRUCTIONS.md`
4. The phase file for the current task (start with `docs/PHASE_2_DECISIONS.md`).

## Planned technology

React + Vite + TypeScript · Tailwind CSS · Three.js via React Three Fiber · Drei (as needed) ·
GSAP + ScrollTrigger · GLB/glTF assets · Git + GitHub · Netlify (provisional deployment).

Exact package versions and several business facts (contact details, confirmed services,
dragon asset, performance budgets) are intentionally **OPEN** until validated — see the
decision register before assuming any default is final.

## Guardrails (always enforced)

- Never invent clients, testimonials, awards, metrics, or project outcomes.
- Label self-initiated work as a concept.
- Verify commercial licenses for all assets, fonts, and media.
- Keep the site usable without WebGL and under `prefers-reduced-motion`.
- Do not deploy, publish, purchase, or send anything without owner approval.

## Next step

Phases 1–3 are complete (Gates 1–3). **Phase 4 — 3D Asset & Technical Prototype** is next
(not started): prove the dragon-led experience on the target hardware, finalize the
asset/license (CC-BY-4.0 attribution for "European Dragon" by Nonexistent 101), and measure
a performance baseline before the Phase 5 core build.
