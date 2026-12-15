# COMPONENT INVENTORY — NEXORA Phase 3 (DRAFT for Gate 3)

**Phase:** 3 — Design System & Wireframes
**Tokens:** `DESIGN_SYSTEM.md` (color, type, spacing). All components use tokens, never hard-coded values.

## States convention

Every interactive component documents: `default · hover · focus · active · disabled`. Focus must be visible; disabled must not rely on color alone.

## 1. Header / Navigation

- Logo (left), primary nav (Home · About · Services · Work · Contact), right-aligned CTA optional.
- Sticky only if it improves usability; never obscures content.
- **Mobile:** compact bar + `☰` button → accessible menu (keyboard + touch), reliable close (Esc / backdrop / X).
- Focus ring on all links; `aria-current` on active section.

## 2. Buttons

- **Primary:** high-contrast fill (accent or gradient accent on key moments only), verb-led label ("Explore Work", "Start a Project"). States: default / hover (slight lift or glow) / focus (visible ring) / active (press) / disabled (reduced opacity + not color-only + `aria-disabled`).
- **Secondary:** lower emphasis, still clearly interactive. Same state set.
- Never use color alone to signal disabled.

## 3. ServiceCard

- Fields: icon/visual, title, outcome line, short description, optional link.
- Hover/focus: subtle lift + accent border; dragon may glance toward active card (desktop).
- Touch: all info available without hover.

## 4. ProjectCard

- Fields: image/visual, title, category, role, one-line description, "view" link.
- Real work only; self-initiated work labeled "Concept".
- Hover: image scale/overlay subtle; focusable.

## 5. ProcessStep

- Numbered step (1–5), title, short description.
- Horizontal on desktop, vertical on mobile; connector line/arrow.
- Dragon suggests progression between steps.

## 6. ContactForm

- Fields: Name, Email, Message (+ optional project type). Client-side validation.
- Persistent labels; clear error messages tied to fields (`aria-describedby`, `aria-invalid`).
- Do NOT claim success until a real endpoint/provider is configured (Phase 5, owner approval).
- Success state only after actual submission. WhatsApp/contact destination = OPEN until owner supplies (C-06).
- Fully keyboard operable; no unexpected input clearing.

## 7. Footer

- Brand, nav, contact channels, social (only if real), auto-generated copyright year, legal/privacy links if required.
- **Must include the dragon asset attribution credit** (CC-BY-4.0, Nonexistent 101) per `ASSET_EVALUATION.md`.
- Keep text readable over any background.

## 8. DragonScene (3D layer container)

- Fixed/absolute `<Canvas>` (React Three Fiber) behind/around semantic content; never renders essential text.
- Props/state: current `sceneState` (hero/about/services/work/process/contact) drives camera, pose, lighting, particle density.
- One canvas; pause render when offscreen/hidden; adaptive DPR.
- **Fallback:** static poster (`public/models/dragon.glb` poster or image) + full HTML when WebGL unavailable or `prefers-reduced-motion`.
- Pointer parallax desktop-only, limited range; respects reduced motion.

## Accessibility checklist (per component)

- [ ] Semantic HTML + landmarks
- [ ] Visible focus everywhere
- [ ] Labels for all form fields
- [ ] Touch targets ≥ 44px
- [ ] Reduced-motion variants
- [ ] No color-only state signaling
- [ ] Contrast AA on rendered backgrounds

## Next

Approve at Gate 3, then Phase 5 (core build) implements these components with real content.
