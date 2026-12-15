# WIREFRAMES — NEXORA Phase 3 (Creative/UI Agent output, DRAFT)

**Phase:** 3 — Design System & Wireframes
**Depends on:** `DESIGN_SYSTEM.md` (tokens), `research/STORYBOARD.md`, `research/ASSET_EVALUATION.md`
**Status:** DRAFT for **Gate 3** owner review — not approved.

Box diagrams below are structural wireframes (not visual mockups). `🐉` = dragon 3D layer; `[ ]` = copy/content; `(CTA)` = call-to-action. All sections must read fully **without** the 3D layer (a11y + no-WebGL fallback).

## Global layout shell

```
┌──────────────────────────────────────────────┐
│ LOGO            Home About Services Work Contact  [☰ mobile] │  ← sticky, visible focus
├──────────────────────────────────────────────┤
│                                                │
│              <section content scrolls>          │
│                                                │
├──────────────────────────────────────────────┤
│ FOOTER: brand · nav · contact · social · (credits/license) │
└──────────────────────────────────────────────┘
```
3D canvas is a fixed/absolute layer behind or beside semantic HTML; HTML always owns text, nav, CTAs.

## Desktop wireframes

### Hero
```
┌────────────────────────────────────────────┐
│ [ NEXORA ]            nav…                 │
│                                              │
│        🐉 (full dragon, idle reveal)         │
│                                              │
│  Beyond Digital.                             │
│  Beyond Ordinary.          [Explore Work](CTA)│
│  short positioning line    [Discover NEXORA] │
│  (skip-intro / reduced-motion toggle)        │
└────────────────────────────────────────────┘
```
Dragon: full reveal, no headline/CTA blocked. Pointer parallax limited (desktop only).

### About
```
┌────────────────────────────────────────────┐
│  🐉 (side/background companion)              │
│  Who is NEXORA                              │
│  [ paragraph copy ]  [ paragraph copy ]      │
│  [ value points / approach ]                 │
└────────────────────────────────────────────┘
```
Dragon steps to supporting role; copy priority.

### Services
```
┌────────────────────────────────────────────┐
│  Services we offer                          │
│  🐉(guides attention, not a card object)    │
│  ┌────────┐ ┌────────┐ ┌────────┐           │
│  │ Card 1 │ │ Card 2 │ │ Card 3 │  (hover/focus lift)│
│  └────────┘ └────────┘ └────────┘           │
│  ┌────────┐ ┌────────┐ ┌────────┐           │
│  │ Card 4 │ │ Card 5 │ │ Card 6 │           │
│  └────────┘ └────────┘ └────────┘           │
└────────────────────────────────────────────┘
```
6 proposed services (C-03 owner-confirm). Dragon glances toward active card.

### Work
```
┌────────────────────────────────────────────┐
│  Selected Work          🐉(framing/transition)│
│  ┌────────────┐ ┌────────────┐               │
│  │ project img│ │ project img│  (real or labeled concept)│
│  │ title/role │ │ title/role │               │
│  └────────────┘ └────────────┘               │
│  [ load more ]                               │
└────────────────────────────────────────────┘
```
Project imagery dominates; dragon is a passing motif between entries.

### Process
```
┌────────────────────────────────────────────┐
│  How we work          🐉(progression)       │
│  1 Discover → 2 Design → 3 Develop → 4 Test → 5 Launch │
└────────────────────────────────────────────┘
```

### Contact
```
┌────────────────────────────────────────────┐
│  Start a project        🐉(return/portal pose)│
│  [ Name ] [ Email ]                          │
│  [ Message ]                                 │
│  [ Send ] (CTA)   (WhatsApp if owner approves)│
│  validation + success/error states           │
└────────────────────────────────────────────┘
```
Form fully keyboard accessible; dragon never covers inputs.

## Mobile wireframes (stacked, single column)

```
┌──────────────┐
│ [☰] NEXORA   │  ← tap menu, clear close
├──────────────┤
│ 🐉 poster / simplified (or static fallback) │
│ Beyond Digital. Beyond Ordinary.            │
│ [Explore Work] [Discover]                   │
├──────────────┤
│ About copy (stacked)                        │
├──────────────┤
│ Services: Card / Card / Card (vertical)     │
├──────────────┤
│ Work: image / image (vertical)              │
├──────────────┤
│ Process: 1→2→3→4→5 (vertical)              │
├──────────────┤
│ Contact form (stacked fields)               │
├──────────────┤
│ Footer                                       │
└──────────────┘
```
Mobile 3D: prefer static poster or heavily simplified scene (DESIGN_SYSTEM §9). Touch + scroll only; no hover dependency.

## Responsive & a11y notes

- Breakpoints (DESIGN_SYSTEM §8): ≤374, 375–767, 768–1023, 1024–1439, ≥1440.
- Visible keyboard focus on every control; semantic landmarks/headings.
- `prefers-reduced-motion`: static/slow scene; no parallax.
- No-WebGL: poster image + full HTML content (no essential info in canvas).
- Contrast checked on rendered dark backgrounds (WCAG AA target).
- Do not rely on color alone for state.

## Gate 3 questions for owner

- Approve section sequence + dragon per-section role?
- Confirm 6 service labels (or trim)?
- Confirm mobile = static poster default?
- Any section to add/remove before build (Phase 5)?
