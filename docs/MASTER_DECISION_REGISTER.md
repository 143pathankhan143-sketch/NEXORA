# NEXORA — Master Decision Register

This file is the central source of truth for decisions across all eight phases.

## Status meanings

- **LOCKED:** Confirmed direction; agents must follow it.
- **DEFAULT:** Recommended implementation choice; use unless evidence gives a strong reason to propose a change.
- **OWNER APPROVAL REQUIRED:** Do not execute/publish/spend until the owner approves.
- **OPEN:** Information is not yet known and must not be invented.

## A. Brand and creative identity

| ID | Decision | Status |
|---|---|---|
| B-01 | Brand name is NEXORA | LOCKED |
| B-02 | Tagline is “Beyond Digital. Beyond Ordinary.” | LOCKED |
| B-03 | Target quality is Awwwards / FWA-level craft, not guaranteed award recognition | LOCKED |
| B-04 | Full immersive 3D experience | LOCKED |
| B-05 | One recurring dragon is the main visual centerpiece throughout the site | LOCKED |
| B-06 | Futuristic colorful palette with multiple vibrant hues | LOCKED |
| B-07 | Dark foundation with controlled cyan, blue, violet, magenta, orange, and warm highlights | DEFAULT |
| B-08 | Dragon should feel intelligent, elegant, powerful, and futuristic—not horror or cartoon style | DEFAULT |
| B-09 | Exact dragon anatomy, model, rig, and final color/material treatment | PROTOTYPE ACCEPTED — stock "European Dragon" (Nonexistent 101, CC-BY-4.0; attribution required). Final bespoke rework/commission = OPEN, owner-budgeted option for final polish (Phase 6/7); no paid asset without owner approval. |
| B-10 | No imitation of another site's distinctive art, copy, or signature interaction | LOCKED |

## B. Content and business

| ID | Decision | Status |
|---|---|---|
| C-01 | Main sections: Hero, About, Services, Work, Process, Contact, Footer | DEFAULT |
| C-02 | Primary navigation: Home, About, Services, Work, Contact | DEFAULT |
| C-03 | Proposed services may include web design/development, UI/UX, e-commerce, branding, interactive 3D, maintenance | PROPOSED; owner must confirm |
| C-04 | Real projects only, or clearly labeled self-initiated concept projects | LOCKED |
| C-05 | Client logos, testimonials, results, metrics, and claims must be verified | LOCKED |
| C-06 | Final business address, email, WhatsApp number, social accounts | OPEN; owner input |
| C-07 | Contact form provider and data handling | OWNER APPROVAL REQUIRED |

## C. Technology

| ID | Decision | Status |
|---|---|---|
| T-01 | React + Vite + TypeScript | DEFAULT |
| T-02 | Tailwind CSS | DEFAULT |
| T-03 | Three.js via React Three Fiber | DEFAULT |
| T-04 | GSAP + ScrollTrigger for coordinated timelines | DEFAULT |
| T-05 | Drei helpers only when needed | DEFAULT |
| T-06 | Lenis only after accessibility and performance validation | CONDITIONAL |
| T-07 | GLB/glTF for 3D assets | DEFAULT |
| T-08 | Git and GitHub for source control | DEFAULT |
| T-09 | Netlify as initial deployment candidate | DEFAULT; validate form/hosting needs |
| T-10 | Exact package versions | OPEN until setup; check current stable compatibility |

## D. Device and performance

| ID | Decision | Status |
|---|---|---|
| P-01 | Primary dev device: Windows 11, Intel, 16 GB RAM, 256 GB storage, integrated graphics | LOCKED CONTEXT |
| P-02 | Optimize for integrated graphics and mid-range Android devices | LOCKED |
| P-03 | Progressive 3D loading and compressed assets | LOCKED |
| P-04 | Static or lightweight fallback when WebGL fails | LOCKED |
| P-05 | Respect prefers-reduced-motion | LOCKED |
| P-06 | Exact FPS, Lighthouse, and load-time targets | OPEN until prototype baseline |

## E. AI workflow

| ID | Decision | Status |
|---|---|---|
| A-01 | AI agents do bounded specialist tasks; human owner is final approver | LOCKED |
| A-02 | Start with one orchestrator and one coding agent | DEFAULT |
| A-03 | Add specialists for independent work only | LOCKED |
| A-04 | One agent owns a file group at a time | LOCKED |
| A-05 | Agents must report checks actually run; no fabricated pass claims | LOCKED |
| A-06 | Public deployment requires owner approval | LOCKED |

## F. Phase decisions

| Phase | Main decisions | Status |
|---|---|---|
| 1 | Brand, tagline, dragon-led direction, colorful palette, AI-led workflow | LOCKED |
| 2 | Reference research, originality rules, visitor journey, storyboard | COMPLETE — Gate 2 owner-approved |
| 3 | Design tokens, responsive layouts, content hierarchy, components | COMPLETE — Gate 3 owner-approved |
| 4 | Dragon asset source, model complexity, rig, rendering strategy | PROTOTYPE BUILT — "European Dragon" (CC-BY-4.0) accepted; Gate 4 owner-approved; Phase 5 approved |
| 5 | App structure, semantic content, section implementation, forms | COMPLETE — Gate 5 owner-approved (merged); real content C-03/C-06 owner input (open) |
| 6 | Scene choreography, pointer behavior, scroll motion, fallbacks | Gate 6 approved; owner-requested clip/movement follow-up implemented, visual re-review pending; target-device FPS remains open in Phase 7 |
| 7 | Device matrix, accessibility, performance budgets, bug severity | IN PROGRESS — code-side resilience/a11y started; target-device and owner QA pending |
| 8 | Hosting, domain, analytics, legal pages, award submission | OWNER APPROVAL REQUIRED |

## G. Change-control rule

Any agent proposing a change to a LOCKED decision must create a short decision proposal containing:
1. Existing decision ID.
2. Reason for change.
3. Evidence or test results.
4. Alternatives considered.
5. Impact on schedule, budget, performance, and design.
6. Recommended option.

Wait for owner approval before applying the change.
