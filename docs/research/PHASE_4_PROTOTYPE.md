# PHASE 4 — 3D ASSET & TECHNICAL PROTOTYPE

**Phase:** 4 — 3D Asset & Technical Prototype
**Status:** Prototype built & serving; Gate 4 owner review pending
**Date:** 2026-12-15

## 1. Asset sourcing decision (PHASE_4_DECISIONS §4.1)

We followed the recommended order and chose **option 1 — an existing commercially licensed GLB**.

| Option | Candidate | Verdict |
|---|---|---|
| 1. Existing licensed GLB | "European Dragon" by Nonexistent 101 (Sketchfab, CC-BY-4.0) | ✅ ADOPTED for prototype |
| 2. AI-assisted generation | — | Not needed yet; higher rights/quality risk |
| 3. Custom commission | — | Deferred; consider only if final art direction demands a bespoke creature |

## 2. Asset comparison sheet

| Attribute | Candidate (adopted) | If commissioned later |
|---|---|---|
| Cost | Free (attribution only) | High |
| Time | Immediate | Weeks |
| Topology | 42,338 tris (low-poly) | Tunable |
| Rig / anims | 5 clips (Fly/Walk/Run/Idle Stand/Idle Sit) | Custom |
| License | CC-BY-4.0 (attribution required) | Per contract |
| Creative fit | Generic-fantasy stock look | Bespoke futuristic/iridescent |
| Risk | May not match final art direction | Cost + schedule |

**Recommendation:** use this model to prove the technical experience now; revisit bespoke rework (materials/texture to futuristic palette, or commission) before the final launch if the stock look reads as generic.

## 3. License register

- **Model:** "European Dragon" — Nonexistent 101 — https://sketchfab.com/3d-models/european-dragon-82f393a2e6c048ad80c171ce3b3a7b87
- **License:** CC-BY-4.0 — https://creativecommons.org/licenses/by/4.0/
- **Required credit (footer + register):** "European Dragon" by Nonexistent 101, licensed under CC-BY-4.0, with source link.
- **If modified** (re-texturing to the futuristic look): credit must also state modifications were made.
- At Phase 4: `public/models/dragon.glb` (working) + `public/models/dragon-high.7z` (hi-res source backup). In Phase 7 the archive moved to `source-assets/dragon-high.7z` so it is excluded from deployment output.

## 4. Prototype built

Stack: Vite + React + TypeScript + @react-three/fiber + @react-three/drei + Tailwind (per `TECHNICAL_ARCHITECTURE.md`).

| File | Role |
|---|---|
| `src/scenes/DragonScene.tsx` | One `<Canvas>`, adaptive DPR, FPS `Stats`, scroll + idle |
| `src/scenes/DragonModel.tsx` | `useGLTF` load, `useAnimations` (Idle Stand), scroll-driven rotation + limited pointer parallax, idle bob |
| `src/scenes/SceneLighting.tsx` | Lights + offline `RoomEnvironment` IBL (no external HDR fetch) |
| `src/App.tsx` | HTML content layer + WebGL/`prefers-reduced-motion` fallback switch |

Implemented per §4.3–4.4: one model, one camera, basic lighting, idle animation, limited pointer response, one scroll-linked rotation, static fallback, adaptive pixel ratio. No expensive post-processing yet.

## 5. Performance baseline (measured here)

| Metric | Value | Note |
|---|---|---|
| Build | 624 modules, built in ~7s | ✅ compiles |
| JS bundle | ~1.04 MB (290 KB gzip) | three.js dominates; code-split in Phase 5/7 |
| Dragon GLB | 8.6 MB (6× PNG textures, embedded) | compress to KTX2/Basis in Phase 5/7 |
| Serve | index + `/models/dragon.glb` → HTTP 200 | ✅ asset path correct |
| FPS on target laptop | **NOT measured** | no GPU in this environment; measure on Intel integrated-graphics laptop (P-06) |

## 6. Fallback strategy

- No WebGL → render HTML only + radial-gradient background (placeholder).
- `prefers-reduced-motion` → same fallback (no canvas).
- **TODO:** replace gradient with a rendered poster image `public/models/dragon-poster.webp` so the fallback still shows the creature.

## 7. Verification status (honest)

- ✅ Verified here: production build, dev/preview serve, GLB asset path, fallback code path, license documented.
- ⚠️ Not verified here (needs target hardware / browser): actual GPU rendering, visual framing & scale of the dragon, real FPS, texture-memory pressure.

## 8. Open items → Phase 5

- Tune camera/scale framing on the real laptop.
- KTX2 texture compression + optional Draco/Meshopt mesh compression.
- Code-split the 3D bundle; lazy-load the dragon.
- Add poster fallback image; confirm attribution credit placement.
- Finalize whether stock model is kept or reworked/commissioned (B-09).
