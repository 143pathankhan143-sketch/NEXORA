# PHASE 4 — COMPLETION RECORD

**Status:** ✅ PROTOTYPE COMPLETE — Gate 4 owner-approved (2026-12-15); Phase 5 approved to start
**Phase:** 4 — 3D Asset & Technical Prototype
**Date recorded:** 2026-12-15

## 1. Objective (from `PHASE_4_DECISIONS.md`)

Prove the dragon-led visual experience is achievable on the owner's hardware before committing to a heavy production asset.

## 2. Deliverables produced

| Deliverable | File / artifact | State |
|---|---|---|
| Asset comparison sheet | `docs/research/PHASE_4_PROTOTYPE.md` §2 | ✅ |
| License register | `docs/research/PHASE_4_PROTOTYPE.md` §3 (+ `ASSET_EVALUATION.md`) | ✅ |
| Chosen dragon asset recommendation | "European Dragon" (Nonexistent 101, CC-BY-4.0) | ✅ adopted |
| Working 3D proof of concept | `src/scenes/*`, `src/App.tsx`, `package.json` | ✅ builds & serves |
| Performance baseline | `PHASE_4_PROTOTYPE.md` §5 | ⚠️ partial (FPS on target pending) |
| Mobile / no-WebGL fallback demo | `App.tsx` fallback path + `RoomEnvironment` IBL | ✅ coded; poster image TODO |

## 3. Acceptance criteria — status

| Criterion | Met? | Notes |
|---|---|---|
| Dragon loads and renders on target laptop | ⚠️ Partial | Build + serve verified; GPU render/FPS needs the Intel laptop. |
| Animation is stable enough for evaluation | ⚠️ Partial | Pipeline stable; visual stability not measured on target. |
| Pointer behavior is subtle and optional | ✅ | Limited parallax; desktop only; reduced-motion disables canvas. |
| Fallback is functional | ✅ | WebGL/`prefers-reduced-motion` detection → HTML + gradient. |
| License terms are documented | ✅ | CC-BY-4.0 attribution recorded. |
| Asset size and rendering cost measured | ⚠️ Partial | GLB 8.6 MB, bundle 290 KB gzip; FPS not yet measured. |

## 4. What was proven

The full pipeline works: Vite + React Three Fiber loads the GLB, plays an idle clip, drives a scroll-linked rotation with limited pointer parallax, uses adaptive DPR, and falls back gracefully. The app builds and serves the model over HTTP 200.

## 5. What still needs the target device (Phase 5/7)

- Real FPS / frame stability on the Windows Intel integrated-graphics laptop (P-06).
- Visual framing/scale tuning of the dragon.
- KTX2 texture + mesh compression; code-splitting.
- Poster fallback image; attribution placement.

## 6. Gate 4 (owner review) — ✅ APPROVED 2026-12-15

- [x] **Owner confirms the dragon asset** — stock "European Dragon" (Nonexistent 101, CC-BY-4.0) is accepted for the prototype. Attribution (author + license + source link) ships with the build.
- [x] **Owner confirms the prototype experience** — direction accepted as-is for now; a bespoke rework or commissioned model remains a **deferred, optional** final-art-direction decision (B-09 open for the final look only, not a blocker).
- [x] **Owner approves Phase 5** — the core build may start.

### B-09 status (recorded 2026-12-15)
- **Prototype scope:** stock "European Dragon" GLB is ACCEPTED. No premium/bespoke asset needed to proceed.
- **Final art direction:** a bespoke rework or commissioned model is an OPEN, owner-budgeted option for a final polish pass (Phase 6/7). Nothing fabricated; no paid asset without owner approval.

> Honest limits for this phase are recorded in `docs/complete phases/PHASE_4_LIMITATIONS.md`.
