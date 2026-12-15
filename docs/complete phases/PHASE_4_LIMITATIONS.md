# PHASE 4 — WHAT THE AGENT CANNOT DO / DID NOT DO

**Companion to:** `docs/complete phases/PHASE_4_COMPLETION.md`
**Phase status:** ✅ PROTOTYPE COMPLETE (Gate 4 owner-approved 2026-12-15); Phase 5 approved
**Recorded:** 2026-12-15

## What was NOT done in Phase 4 (and why it is legitimately deferred)
- **Real FPS / frame stability on the target laptop was NOT measured.**
  *Why:* the sandbox has no GPU and is not the owner's Windows/Intel integrated-graphics machine. Build + HTTP serving were verified (index + `dragon.glb` return 200), but visual FPS needs the owner's laptop. → Phase 5/7.
- Visual framing / scale tuning of the dragon was NOT done on a real device. → Phase 5/7.
- **KTX2 texture + mesh compression and code-splitting were NOT applied.** → Phase 5/7 optimization.
- **Poster fallback image was NOT created** (reduced-motion / no-WebGL path uses a gradient placeholder for now).
- **Final attribution placement in the UI was NOT added** (CC-BY-4.0 credit recorded in docs, not yet rendered on-screen).
- **No bespoke dragon model was created.** Stock "European Dragon" (CC-BY-4.0) was integrated as-is. Bespoke rework/commission is an OPEN, owner-budgeted option (B-09).

## What the agent absolutely CANNOT do (hard limits — regardless of effort)
- Cannot measure real FPS / frame stability without the target hardware — the owner must run the build on the Intel laptop (P-06). The agent can only report build success and bundle/asset sizes.
- Cannot create a bespoke / production-grade 3D dragon (modeling, rigging, texturing, animation to a custom spec) — that requires a 3D artist + owner direction/budget.
- Cannot commission or purchase a premium asset without owner approval + budget (third party).
- Cannot deploy or publicly serve the prototype — needs a hosting account, domain/DNS, and secrets (owner).
- Cannot guarantee the prototype "looks premium enough" — subjective; owner approved the direction at Gate 4, final polish remains owner's call.
- Cannot legally certify CC-BY-4.0 compliance beyond standard attribution (author + license + source link + modification note); formal legal review is the owner's.

## Shared hard limits (apply to every phase)
- No fabricated clients/metrics/awards (B-10, C-04/C-05 LOCKED).
- No real business facts without owner input (C-06, C-03).
- No award guarantee (B-03).
- No real-device/GPU testing in sandbox.
- No deployment / third-party asset purchase / production 3D art without owner.

## Carried forward / owner actions required
- Run the build on the Intel laptop and report FPS (P-06) — feeds Phase 5/7 budgets.
- Decide later (Phase 6/7) whether B-09 bespoke rework is wanted (budgeted, optional).
- Supply real content (C-03, C-06) before Phase 5 publish path.
