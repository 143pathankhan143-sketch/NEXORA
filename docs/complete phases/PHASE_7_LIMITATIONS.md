# PHASE 7 — WHAT THE AGENT CANNOT DO / DID NOT DO

**Companion to:** `docs/complete phases/PHASE_7_PROGRESS.md` (progress; completion record not yet created)
**Phase status:** 🔄 IN PROGRESS — code-side QA started; hardware and owner review pending
**Recorded:** 2026-12-14

> Phase 7 has started. The items below are hard limits on the work so far and on what still
> requires target hardware, a human reviewer, or owner-provided measurements.

## What will NOT be done by the agent alone (needs owner / hardware / specialists)
- No real-device matrix testing (Intel laptop, mid-range Android, other browsers).
  *Why:* sandbox has no GPU/device; only headless build/lint checks are possible here.
- No formal human accessibility audit (e.g., screen-reader user testing, WCAG sign-off by a certified auditor).
  *Why:* requires a human auditor / assistive-tech user.
- No guaranteed Lighthouse / FPS numbers — only measured on the owner's hardware.

## What the agent absolutely CANNOT do (hard limits — regardless of effort)
- Cannot measure real FPS / Lighthouse / load times on target hardware (P-06) — owner must run on the Intel laptop and report.
- Cannot guarantee 60fps or a specific Lighthouse score — only optimize toward budgets the owner sets after the baseline.
- Cannot run real users through the site (no audience access).
- Cannot certify legal/WCAG compliance — the agent applies best-practice a11y (semantic HTML, reduced-motion, contrast tokens) but formal sign-off is the owner's/auditor's.
- Cannot invent QA pass rates or bug counts (C-04/C-05 LOCKED — only report checks actually run).
- Cannot deploy or fix issues that require owner-hosted infrastructure.

## Shared hard limits (master list in PHASE_8_LIMITATIONS)
No fabricated metrics, no award guarantee, no real-device testing in sandbox, no unapproved
deployment or infrastructure changes, no third-party asset purchase, no production 3D art
without owner approval. (See PHASE_1 / PHASE_8.)

## Owner actions required
- Test the live site on Intel laptop + a mid-range phone; share browser, viewport, FPS / Lighthouse observations (sets P-06 budgets).
- Commission a human a11y audit if a formal WCAG claim is needed.
- Approve at Gate 7.
