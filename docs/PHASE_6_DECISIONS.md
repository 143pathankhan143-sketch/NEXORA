# PHASE 6 — IMMERSIVE MOTION & INTERACTION

## Objective
Integrate the approved dragon and choreograph the page as one coherent experience.

## Decisions

### 6.1 Dragon continuity
- Use one primary dragon model/scene as the recurring visual identity.
- Coordinate section changes through a single scene-state/timeline owner.
- Adjust camera, transform, lighting, and pose by section.
- Avoid mounting duplicate heavy scenes without evidence.

### 6.2 Motion system
- GSAP + ScrollTrigger for choreographed timelines.
- Use one clear owner for scroll-to-scene coordination.
- Lenis is optional and must pass native-scroll, keyboard, reduced-motion, and performance checks.
- Avoid multiple competing animation libraries.

### 6.3 Interaction behavior
- Desktop pointer response: subtle head/camera parallax with limited range.
- Touch: scroll/tap; no hover-only information.
- Scroll: section transitions are smooth but do not trap or hijack scrolling.
- Buttons and links remain normal accessible HTML controls.
- No auto-playing sound.
- Intro may be skipped.

### 6.4 Reduced motion and fallback
- Respect `prefers-reduced-motion`.
- Provide static or very low-motion scene.
- WebGL unavailable: show fallback image and preserve all content.
- Context loss: recover gracefully where practical.
- Do not flash or use rapid high-contrast motion.

### 6.5 Visual hierarchy
- Dragon supports the message, never hides headline, navigation, CTA, project content, or form.
- Use calmer visual zones behind body copy.
- Motion must have a narrative or usability purpose.

## Deliverables
- Integrated dragon scene.
- Section-based scene states.
- Hero and scroll timelines.
- Pointer interactions.
- Reduced-motion mode.
- WebGL fallback.
- Interaction QA report.

## Acceptance criteria
- Scene transitions are coherent.
- No scroll lock or broken browser navigation.
- Touch devices remain usable.
- Keyboard focus is not blocked.
- Reduced-motion and fallback modes work.
- No critical animation/runtime errors.

## Gate 6
Owner reviews the integrated experience on desktop and mobile before final QA.
