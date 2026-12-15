# CONTENT INVENTORY & MOTION MAP — NEXORA Phase 2

**Phase:** 2 — Research & Experience Strategy
**Status:** DRAFT for Gate 2 — content facts marked OPEN need owner input; nothing is invented.

## Content inventory (by section)

| Section | Content type | Fields / notes | Status |
|---|---|---|---|
| Global | Brand mark, nav, footer | Home · About · Services · Work · Contact; social only if real | DEFAULT |
| Hero | Headline, subhead, 2 CTAs, dragon | Tagline LOCKED; CTA labels proposed | DEFAULT |
| About | Copy blocks, maybe stats | Who/why/how; no fake metrics | OPEN copy |
| Services | 6 proposed cards | Label, outcome, description, visual | C-03 PROPOSED (owner confirm) |
| Work | Project entries | Role, challenge, approach, deliverables, outcome | REAL only / label concept |
| Process | 5 steps | Discovery→Design→Dev→Test→Launch | DEFAULT |
| Contact | Form + channels | Email, WhatsApp, social | C-06 OPEN (owner) |
| Footer | Brand, nav, legal, year | Copyright year generated; privacy if required | DEFAULT |

**Services proposed (PROPOSED — do not publish until owner confirms, C-03):**
Website Design & Development · UI/UX Design · E-commerce Experiences · Branding & Digital Identity · Interactive 3D Web Experiences · Website Optimization & Maintenance.

**Truth rules applied:** no fabricated clients, testimonials, awards, metrics, or results. Concept work labeled. Asset licenses verified before use.

## Motion / interaction map

| Section | Trigger | Animation | Reduced-motion fallback | Input rule |
|---|---|---|---|---|
| Hero | Load / scroll | Dragon idle breathing; gentle entrance; limited pointer parallax (desktop) | Static poster; no parallax; intro skippable | Mouse optional; keyboard reachable |
| About | Scroll-in | Dragon reframes to companion; copy fades up | Same, no motion | Touch/scroll |
| Services | Hover/focus | Active card lifts; dragon glances toward it | State change without movement | Keyboard focus works |
| Work | Scroll | Cards reveal; dragon as transition motif | Reveal without motion | Touch/scroll |
| Process | Scroll | Step progression paced | Steps static, clearly numbered | Touch/scroll |
| Contact | Scroll / focus | Dragon settles to final pose | Static poster behind form | Form fully keyboard accessible |
| Global | `prefers-reduced-motion` | All motion minimized / off | Full static experience | N/A |

## Global motion language (from CREATIVE_DIRECTION §7)

- Smooth, deliberate, cinematic — no constant shaking/spinning/flashing.
- Slow idle; small head/eye response to pointer on desktop only.
- Camera parallax with limited range; scroll-linked transitions with controlled easing.
- Hover feedback on controls; no auto-playing sound.
- Pause/skip for any lengthy intro.

## Performance & fallback guardrails (from P-03/P-04, TECHNICAL_ARCHITECTURE §6)

- Progressive 3D loading; compressed GLB/glTF + textures.
- Adaptive device pixel ratio; reduce effects on weak devices.
- Static poster / no-WebGL fallback preserves all text + navigation.
- Pause rendering when tab hidden or scene offscreen.

## Handoff

This inventory + motion map feeds **Phase 3 (Design System & Wireframes)** and the
**Phase 4 (3D asset & technical prototype)**. The dragon asset itself remains OPEN (B-09)
until a sourced, licensed model is evaluated in the prototype.
