# PHASE 7 — QA, ACCESSIBILITY & PERFORMANCE

## Objective
Turn the feature-complete site into a stable, accessible, responsive production candidate.

## Decisions

### 7.1 Device test matrix
Minimum:
- Owner's Windows 11 Intel integrated-graphics laptop.
- One mid-range Android phone.
- Chrome desktop/mobile.
- One additional browser where available.
- Narrow mobile viewport and wide desktop viewport.

### 7.2 Performance measurement
Measure, do not guess:
- Initial page load and critical content visibility.
- Total and per-asset size.
- Largest contentful paint and layout shifts where measurable.
- Main-thread work and long tasks.
- WebGL frame behavior on target devices.
- Memory/texture pressure where tooling allows.

Set final numeric budgets after Phase 4 prototype baseline. Do not promise a fixed FPS or Lighthouse score without measurement.

### 7.3 Performance decisions
- Lazy-load non-critical models and media.
- Compress GLB/glTF and textures where compatible.
- Limit material count, draw calls, particles, shadows, and post-processing.
- Use adaptive pixel ratio.
- Pause or reduce rendering when hidden/offscreen where practical.
- Use mobile scene simplification.
- Provide static fallback.

### 7.4 Accessibility QA
- Keyboard-only navigation.
- Visible focus states.
- Semantic landmarks and heading order.
- Contrast checks.
- Form labels and understandable errors.
- Touch target review.
- Reduced-motion behavior.
- No essential information conveyed only by color, sound, or animation.

### 7.5 Defect severity
- **P0 Critical:** Site unusable, data/security issue, major broken contact path. Block release.
- **P1 High:** Core section/navigation/3D failure affecting many users. Block release unless owner accepts documented mitigation.
- **P2 Medium:** Noticeable issue with workaround. Fix before launch where practical.
- **P3 Low:** Cosmetic or minor issue. Track for later.

### 7.6 Security and privacy
- No secrets in repository.
- Validate/sanitize form inputs at the server/provider boundary.
- Minimize collected personal data.
- Add privacy information appropriate to actual form/data handling.
- Do not add analytics/tracking without owner approval.

## Deliverables
- QA checklist and defect log.
- Accessibility report.
- Performance report with device and test conditions.
- Asset/license audit.
- Release candidate build.

## Acceptance criteria
- No open P0 defects.
- P1 defects fixed or explicitly approved with mitigation.
- Core contact flow tested end-to-end.
- Reduced-motion and WebGL fallback verified.
- Performance measurements recorded.
- No unlicensed assets or exposed secrets.

## Gate 7
Owner approves the release candidate after reviewing QA, performance, and content reports.
