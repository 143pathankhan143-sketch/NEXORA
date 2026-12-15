# NEXORA

**Beyond Digital. Beyond Ordinary.**

NEXORA is a premium digital-agency website concept built around one recurring futuristic 3D
dragon. The project combines a responsive React site with an immersive Three.js scene and an
AI-agent-assisted, human-directed workflow.

## Status

| Item | State |
|---|---|
| Phase 1 — Foundation & creative direction | ✅ Complete (Gate 1) |
| Phase 2 — Research & experience strategy | ✅ Complete (Gate 2) |
| Phase 3 — Design system & wireframes | ✅ Complete (Gate 3) |
| Phase 4 — Dragon prototype | ✅ Complete (Gate 4 owner-approved) |
| Phase 5 — Core website | ✅ Complete (Gate 5 owner-approved; merged) |
| Phase 6 — Motion & choreography | ✅ Implementation complete; Gate 6 owner review required |
| Phase 7 — Device, accessibility & performance QA | 🔄 In progress; target-device review pending |
| Phase 8 — Launch | ⏳ Owner approval required |

## Run locally

```sh
npm install
npm run dev
```

Verify TypeScript and production build:

```sh
npx tsc --noEmit
npm run build
```

## GitHub Pages deployment

The site is configured for **GitHub Pages** at [`https://143pathankhan143-sketch.github.io/NEXORA/`](https://143pathankhan143-sketch.github.io/NEXORA/).
The repository's Pages source is already set to **GitHub Actions**. Merging changes to `main`
triggers `.github/workflows/deploy-pages.yml`, which installs dependencies, typechecks, builds
with the repository base path, and deploys the `dist/` artifact. No deployment secrets or paid
hosting are required. The first deployment becomes visible after the Actions workflow completes.

To test the same base-path build locally:

```sh
npm run build -- --mode github-pages
npm run preview -- --base /NEXORA/
```

The 3D scene is lazy-loaded and split into vendor chunks. Real-device FPS / mobile performance
still require owner testing; Three.js remains a large chunk and should be profiled during Phase 7.
The site keeps its semantic HTML content available when WebGL is unavailable or reduced motion
is preferred.

## Documentation

Full navigation: [`docs/INDEX.md`](docs/INDEX.md). Key records:

- [`docs/MASTER_DECISION_REGISTER.md`](docs/MASTER_DECISION_REGISTER.md) — source of truth for
  locked, default, and open decisions.
- [`docs/complete phases/PHASE_5_COMPLETION.md`](docs/complete%20phases/PHASE_5_COMPLETION.md) —
  completed core build.
- [`docs/complete phases/PHASE_6_COMPLETION.md`](docs/complete%20phases/PHASE_6_COMPLETION.md) —
  motion implementation and Gate 6 review checklist.

## Guardrails

- Never invent clients, testimonials, awards, metrics, or project outcomes.
- Label self-initiated work as a concept.
- Keep required CC-BY-4.0 credit for the "European Dragon" by Nonexistent 101.
- Keep the site usable without WebGL and under `prefers-reduced-motion`.
- Do not deploy, publish, purchase, or send anything without owner approval.
