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
| Runtime GLB SHA-256 | `74836057bcc9551659474c89e7e0576156962b0ece6f99602036b4e3888ea02f` |
| Files in repo | `public/models/dragon.glb` (4.71 MB web-optimized runtime file) · `source-assets/dragon-high.7z` (22.9 MB source archive; excluded from web builds) |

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
| Hero | `Idle Stand` | Grounded opening pose; transitions into walking in About |
| About | `Walk` | Companion/guide motion while the copy leads |
| Services | `Walk` | Grounded guiding motion through service content |
| Work | `Idle Stand` | Calmer frame so concept work remains the focus |
| Process | `Fly` | Distinct lift/transition beat before the closing pose |
| Contact | `Idle Sit` | Settles into a quieter closing pose |

This is an unusually good fit: the rigged clips map directly onto the recurring-dragon narrative without building custom animation.

## Recommended working asset

- **`public/models/dragon.glb` (4,712,644 bytes / 4.71 MB)** = primary web-optimized runtime asset. `gltf-transform optimize` v4.5.1 reduced the original 8,997,240-byte GLB by 47.6% using quantized geometry/animation attributes and lossless keyframe resampling. Embedded PNG textures and material assignments were retained unchanged. This reduces transfer size; it does not establish target-device load time or FPS.
- **`source-assets/dragon-high.7z`** = hi-res **source backup only**, kept outside `public/` so it is not copied into the website deployment. Do NOT load the 28.7 MB variant directly. Use only to re-bake sharper textures, then compress to **KTX2/Basis** before any future use (TECHNICAL_ARCHITECTURE §6).

## License register (CC-BY-4.0 — attribution REQUIRED)

CC-BY-4.0 permits commercial use **provided attribution is given**. Required credit (place in site footer + this register):

> "European Dragon" by **Nonexistent 101**, licensed under **CC-BY-4.0**.
> Source: https://sketchfab.com/3d-models/european-dragon-82f393a2e6c048ad80c171ce3b3a7b87
> License: https://creativecommons.org/licenses/by/4.0/

The current web-delivery file has been modified for performance: geometry and animation attributes were quantized and animation keys resampled/deduplicated; embedded textures and material assignments were retained unchanged. The site footer identifies these modifications. Any future re-texturing/material changes must be added to the credit as well.

Reproducible optimization command (output written outside the repo, then reviewed/copied into `public/models/dragon.glb`):

```sh
npx --yes --package=@gltf-transform/cli@4.5.1 gltf-transform optimize public/models/dragon.glb /tmp/dragon-optimized.glb --compress quantize --texture-compress false --simplify false --join false --instance false --palette false --flatten false
```

## Open risks / caveats (do not treat as final art)

1. **Creative fit.** `CREATIVE_DIRECTION.md` warns against "generic fantasy dragon stock appearance" and wants "elegant, futuristic, iridescent." This stock low-poly model may read as generic fantasy. Use it to **de-risk the technical prototype** (camera, animation, performance), but the final bespoke look likely needs **material/texture rework or a commissioned model**.
2. **Performance.** Geometry/animation data are now quantized and the scene is lazy-loaded with adaptive DPR. Embedded PNG textures remain uncompressed for GPU memory; consider KTX2 only after visual/device validation. Target-laptop and Android measurements remain open in Phase 7.
3. **Attribution must ship.** No public launch without the credit visible (owner-approved placement).
4. **Runtime/archive separation.** `public/models/` contains only the runtime GLB; the hi-res archive remains under `source-assets/` and is excluded from deployment output.

## Decision register link

B-09 (dragon anatomy/model/rig/material) remains **OPEN** as a final decision; this candidate is recorded for Phase 4 evaluation. Owner must approve the asset and the attribution plan before production use.
