# STORYBOARD — NEXORA Phase 2 (Creative/UI Agent output, draft)

**Phase:** 2 — Research & Experience Strategy
**Depends on:** `REFERENCE_BOARD.md`
**Status:** DRAFT for Gate 2 owner review — not approved.

This storyboard maps the dragon's role and the visitor's experience section by section, for
both desktop and mobile. It follows the scene-state model from `TECHNICAL_ARCHITECTURE.md`
(hero, about, services, work, process, contact). The dragon is **one model** whose camera,
pose, lighting, and motion change per section — never duplicated.

## Visitor journey map

```
[1] HERO          Visitor gets NEXORA's positioning + dragon reveal in first screen.
        │  (no forced intro; skip/reduced-motion path available)
        ▼
[2] ABOUT         Dragon moves to a supporting role; copy takes visual priority.
        ▼
[3] SERVICES      Dragon guides attention between service areas (not a 3D object per card).
        ▼
[4] WORK          Dragon becomes a framing/transition element; project images dominate.
        ▼
[5] PROCESS       Dragon's movement suggests progression / transformation.
        ▼
[6] CONTACT       Dragon returns to a memorable final pose / portal composition + clear CTA.
```

**Default journey principles (from PHASE_2_DECISIONS §2.3):**
- Understand NEXORA + positioning in the first screen.
- Explore the dragon-led experience without a forced long intro.
- Learn what NEXORA does → see credible (or clearly labeled concept) work → understand process → reach a clear contact action.
- Mobile journey is defined here, not deferred.

## Desktop storyboard

### Section 1 — Hero
- **Layout:** Full-bleed 3D canvas behind; centered/left content column within readable width.
- **Dragon:** Full character reveal, strong silhouette, slow idle "breathing".
- **Camera:** Close hero framing, limited parallax on pointer move (desktop only, optional).
- **Copy:** Brand mark + concise positioning statement (tagline "Beyond Digital. Beyond Ordinary.").
- **CTA:** Primary — "Explore Work" / "Start a Project". Secondary — "Discover NEXORA".
- **Motion:** Gentle entrance; scroll begins the journey. Skip-intro / reduced-motion toggle present.
- **Do not:** Let the dragon block the headline or CTA.

### Section 2 — About
- **Layout:** Content-forward; dragon shifts to a side/background companion.
- **Dragon:** Supporting position, calmer pose; copy priority.
- **Camera:** Pull back / reframe to give copy room.
- **Copy:** Who NEXORA is, how it works, what's distinctive (real, approved copy only).
- **Motion:** Subtle; dragon reacts to section entry.

### Section 3 — Services
- **Layout:** Responsive grid of service cards (real, confirmed services only — C-03 OPEN).
- **Dragon:** Directional visual anchor guiding attention between cards; NOT a separate 3D object per card.
- **Camera:** Mid shot; soft lighting shift to accent active card on hover/focus.
- **Copy:** Each service: clear outcome, concise description, relevant visual — no vague jargon.
- **Motion:** Hover/focus reveals detail; dragon glances toward active area.

### Section 4 — Work
- **Layout:** Project grid/cards with real images; dragon becomes framing/transition element.
- **Dragon:** Subtle; appears at section transitions, steps back during project browsing.
- **Camera:** Wide, calm; project imagery dominates.
- **Copy:** Per project — role, challenge, approach, deliverables, verified outcome (or "concept" label).
- **Motion:** Scroll-linked reveal of project cards; dragon as a passing motif.

### Section 5 — Process
- **Layout:** Step sequence (discovery → design → development → testing → launch).
- **Dragon:** Movement suggests progression / transformation between steps.
- **Camera:** Moves with the step sequence.
- **Copy:** Realistic expectations; what each phase delivers.
- **Motion:** Step transitions paced, not flashy.

### Section 6 — Contact
- **Layout:** Clear enquiry form + contact channels; dragon returns to a memorable final pose.
- **Dragon:** Return/closing pose or portal composition behind the form (must not block inputs).
- **Camera:** Settles into a calm final frame.
- **Copy:** Short form with validation; WhatsApp/contact only if owner confirms destination (C-06 OPEN).
- **CTA:** "Start a Project" / "Send a message".
- **Motion:** Calm; respects reduced motion.

## Mobile storyboard

- **3D strategy (from DESIGN_SYSTEM §9 / PHASE_4 intent):** On phones, prefer a **high-quality static poster** of the dragon (or a heavily simplified scene) to protect performance on Intel-integrated-class and mid-range Android devices. Full live dragon only when profiling allows.
- **Hero:** Poster/fallback dragon + headline + CTAs immediately visible; no wait for 3D.
- **About/Services/Work/Process:** Standard responsive layouts; dragon appears as a lightweight accent or poster only.
- **Contact:** Full accessible form; tap/scroll only, no hover dependency.
- **Navigation:** Clear menu button, visible focus states, reliable close action.
- **Motion:** Reduced by default; `prefers-reduced-motion` fully respected; no scroll hijacking.
- **Input:** Touch + scroll; pointer-parallax (desktop-only) is absent; no hover-only information.

## Open questions for owner (Gate 2)

- Approve the section sequence and the dragon's per-section role?
- Confirm the hero CTA labels ("Explore Work" / "Start a Project")?
- Confirm mobile = static poster fallback as the default (vs. simplified live scene)?
- Any section to add/remove before wireframes (Phase 3)?
