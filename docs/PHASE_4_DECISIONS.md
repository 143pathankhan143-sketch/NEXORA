# PHASE 4 — 3D ASSET & TECHNICAL PROTOTYPE

## Objective
Prove that the dragon-led visual experience is achievable on the owner's hardware before committing to a heavy production asset.

## Decisions

### 4.1 Asset sourcing
Evaluate in this order:
1. Existing commercially licensed GLB/glTF dragon with suitable rig/animation.
2. AI-assisted 3D generation with exportable model and verified commercial rights.
3. Custom artist/commission only if budget is approved.

Do not assume that a model visible on a marketplace is free for commercial use. Record source, creator, license, attribution, and allowed modifications.

### 4.2 Asset requirements
- GLB/glTF preferred.
- Clean silhouette.
- Named animation clips if animated.
- PBR materials.
- Reasonable mesh/material count.
- Texture dimensions appropriate to desktop and mobile.
- Model scale and origin documented.
- Source project available where practical.
- Static fallback render available.

### 4.3 Prototype scope
Build a small isolated prototype:
- One dragon model.
- One camera.
- Basic lighting and environment.
- Idle animation if available.
- Limited pointer response.
- One scroll-linked camera or pose transition.
- Static fallback.
- Performance measurement on the Windows Intel laptop.

### 4.4 Rendering decisions
- React Three Fiber for the scene.
- One primary canvas/scene unless profiling justifies more.
- HTML remains responsible for text and controls.
- Avoid expensive post-processing until the base scene performs well.
- Use adaptive pixel ratio and reduce effects on weaker devices.

### 4.5 Blender decision
Blender is optional, not a prerequisite for the first prototype. Install/use it only if model cleanup, rig adjustment, animation editing, or export optimization requires it and available disk space is sufficient.

## Deliverables
- Asset comparison sheet.
- License register.
- Chosen dragon asset recommendation.
- Working 3D proof of concept.
- Performance baseline.
- Mobile fallback demonstration.

## Acceptance criteria
- Dragon loads and renders on the target laptop.
- Animation is stable enough for evaluation.
- Pointer behavior is subtle and optional.
- Fallback is functional.
- License terms are documented.
- Asset size and rendering cost are measured.

## Gate 4
Owner approves the dragon asset and prototype before production integration. Any paid asset requires separate explicit approval.
