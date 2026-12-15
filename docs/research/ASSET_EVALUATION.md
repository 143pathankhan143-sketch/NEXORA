# DRAGON ASSET EVALUATION & LICENSE REGISTER — NEXORA

**Phase:** 4 input (asset candidate identified during Phase 2/3 prep)
**Date:** 2026-12-15
**Status:** CANDIDATE IDENTIFIED — owner approval + attribution pending. Not yet approved as final art.

## Candidate

| Field | Value |
|---|---|
| Model title | **European Dragon** |
| Author | **Nonexistent 101** (Sketchfab) |
| Source URL | https://sketchfab.com/3d-models/european-dragon-82f393a2e6c048ad80c171ce3b3a7b87 |
| License | **CC-BY-4.0** — https://creativecommons.org/licenses/by/4.0/ |
| Generator | Sketchfab-13.83.0 |
| Format | glTF Binary (GLB), glTF 2.0 |
| Files in repo | `public/models/dragon.glb` (8.6 MB) · `public/models/dragon-high.7z` (22.9 MB, contains hi-res `european_dragon.glb` 28.7 MB) |

## Geometry / rig (from GLB inspection)

| Metric | Value |
|---|---|
| Meshes | 5 |
| Vertices | 24,140 |
| Triangles | **42,338** (low-poly) |
| Materials | 4 (`Low_Poly_Bake`, `Material.001/002/003`) |
| Textures | 6 × PNG (embedded) |
| Nodes | 190 (skinned skeleton: spine/neck/eye/teeth bones) |
| Animations | **5** — `Fly`, `Walk`, `Run`, `Idle Stand`, `Idle Sit` |

## Animation → scene-state mapping (matches STORYBOARD.md)

| Section | Animation clip | Use |
|---|---|---|
| Hero | `Idle Stand` (+ gentle reveal) | Full character reveal, strong silhouette |
| About | `Walk` | Companion/guide, steps to side |
| Services | `Walk` / `Fly` | Directional anchor between cards |
| Work | `Fly` | Framing / transition motif |
| Process | `Walk` | Suggests progression |
| Contact | `Idle Sit` / return pose | Memorable closing composition |

This is an unusually good fit: the rigged clips map directly onto the recurring-dragon narrative without building custom animation.

## Recommended working asset

- **`public/models/dragon.glb` (8.6 MB)** = primary working asset. Compressed textures, loads fast on Intel integrated graphics + mid-range Android (satisfies P-02/P-03).
- **`public/models/dragon-high.7z`** = hi-res **source backup only**. Do NOT load the 28.7 MB variant directly (kills initial load). Use only to re-bake sharper textures, then compress to **KTX2/Basis** before any use (TECHNICAL_ARCHITECTURE §6).

## License register (CC-BY-4.0 — attribution REQUIRED)

CC-BY-4.0 permits commercial use **provided attribution is given**. Required credit (place in site footer + this register):

> "European Dragon" by **Nonexistent 101**, licensed under **CC-BY-4.0**.
> Source: https://sketchfab.com/3d-models/european-dragon-82f393a2e6c048ad80c171ce3b3a7b87
> License: https://creativecommons.org/licenses/by/4.0/

If NEXORA modifies the model (re-texturing to the futuristic/iridescent look), the credit must also state that modifications were made.

## Open risks / caveats (do not treat as final art)

1. **Creative fit.** `CREATIVE_DIRECTION.md` warns against "generic fantasy dragon stock appearance" and wants "elegant, futuristic, iridescent." This stock low-poly model may read as generic fantasy. Use it to **de-risk the technical prototype** (camera, animation, performance), but the final bespoke look likely needs **material/texture rework or a commissioned model**.
2. **Performance.** Even the 8.6 MB GLB should be further optimized: Draco/Meshopt mesh compression + KTX2 textures + adaptive pixel ratio + lazy/progressive load (Phase 4 prototype must measure on the target laptop).
3. **Attribution must ship.** No public launch without the credit visible (owner-approved placement).
4. **Single source of truth.** Both repo files are the same model; keep only `dragon.glb` as the runtime asset and `dragon-high.7z` as archived source to avoid duplication.

## Decision register link

B-09 (dragon anatomy/model/rig/material) remains **OPEN** as a final decision; this candidate is recorded for Phase 4 evaluation. Owner must approve the asset and the attribution plan before production use.
