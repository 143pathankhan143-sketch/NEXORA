# DESIGN SYSTEM — NEXORA

## 1. System status

This is a proposed v0.1 design system. Values are starting tokens for prototypes. Final values must be tested against real content, contrast, and rendered 3D scenes.

## 2. Brand principles

- Futuristic, not difficult to use.
- Colorful, not chaotic.
- Premium, not over-decorated.
- Motion-led, not motion-dependent.
- Consistent across desktop, tablet, and mobile.

## 3. Color tokens

### Foundations
```css
:root {
  --color-bg: #080914;
  --color-bg-elevated: #101326;
  --color-surface: #151A31;
  --color-surface-soft: #1B2340;
  --color-border: rgba(220, 230, 255, 0.14);

  --color-text: #F5F6FF;
  --color-text-muted: #A7ADC4;
  --color-text-subtle: #78819D;

  --color-cyan: #35D9FF;
  --color-blue: #456BFF;
  --color-violet: #8A4DFF;
  --color-magenta: #F04DCE;
  --color-orange: #FF8757;
  --color-gold: #FFD36E;

  --gradient-brand: linear-gradient(
    110deg,
    var(--color-cyan),
    var(--color-blue),
    var(--color-violet),
    var(--color-magenta),
    var(--color-orange)
  );
}
```

### Usage
- Background: deep navy/near-black, not pure black everywhere.
- Main text: near-white.
- Muted text: only for secondary content; check contrast.
- Accent gradient: limited to key brand moments, selected headings, borders, or CTA details.
- Avoid using the full gradient for long paragraphs.
- Do not rely on color alone to communicate state.

## 4. Typography

Use licensed web fonts with reliable fallbacks.

Suggested role system:
- Display: bold geometric or contemporary grotesk.
- Heading: strong sans-serif.
- Body: readable neutral sans-serif.
- UI: same body family for consistency.

Suggested scale (responsive values should be refined in implementation):
```css
:root {
  --font-xs: 0.75rem;
  --font-sm: 0.875rem;
  --font-md: 1rem;
  --font-lg: 1.125rem;
  --font-xl: 1.375rem;
  --font-2xl: 1.875rem;
  --font-3xl: clamp(2.25rem, 5vw, 4.5rem);
  --font-display: clamp(3rem, 8vw, 7.5rem);

  --line-tight: 0.98;
  --line-heading: 1.08;
  --line-body: 1.6;
}
```

Typography rules:
- Keep body text comfortably readable.
- Use short line lengths for paragraphs.
- Do not place thin text over busy imagery.
- Use uppercase sparingly for labels and navigation.
- Avoid excessive letter spacing in body text.

## 5. Spacing and layout

Use a consistent spacing scale:
```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --space-32: 8rem;

  --content-max: 80rem;
  --page-gutter: clamp(1.25rem, 4vw, 4rem);
  --section-space: clamp(5rem, 10vw, 10rem);
}
```

Layout:
- Use a centered content container.
- Keep consistent page gutters.
- Use grid layouts for services and work.
- Allow full-bleed 3D scenes while keeping copy inside a readable content width.
- Avoid excessive horizontal overflow.

## 6. Shape, borders, and depth

- Use restrained corner radii; avoid rounding every element identically.
- Use thin, low-contrast borders for cards and panels.
- Use glass effects selectively; maintain readable contrast.
- Prefer depth through lighting, layering, and composition rather than heavy shadows everywhere.
- Avoid excessive blur on mobile.

## 7. Component guidance

### Navigation
- Clear logo and compact primary navigation.
- Sticky/fixed behavior only if it improves usability.
- Visible active/focus states.
- Mobile menu must support keyboard and touch.

### Buttons
Primary:
- Strong contrast.
- Clear verb-led label.
- Visible hover, focus, pressed, and disabled states.
- Never use color alone to indicate disabled state.

Secondary:
- Lower visual emphasis but still clearly interactive.

### Cards
- Use consistent spacing and hierarchy.
- Hover movement should be subtle.
- Ensure touch devices can access all information without hover.

### Project cards
- Real image/visual, project name, category, and concise description.
- Do not imply a client relationship for self-initiated concepts.

### Forms
- Persistent labels, clear validation, useful error messages.
- Keyboard accessible.
- Do not clear valid input unexpectedly.
- Provide a success state only after actual submission succeeds.

## 8. Responsive breakpoints

Suggested starting breakpoints:
- Small mobile: up to 374px
- Mobile: 375–767px
- Tablet: 768–1023px
- Desktop: 1024–1439px
- Large desktop: 1440px and above

Do not design only for these exact widths. Test fluid resizing and real devices.

## 9. Responsive 3D behavior

- Desktop: full dragon model, controlled pointer response, richer effects when performance allows.
- Tablet: lower pixel ratio, fewer particles, reduced post-processing.
- Mobile: simplified model/animation or high-quality static poster if necessary.
- Low-power mode: disable expensive effects and preserve content.
- Reduced motion: use static or gently animated scene.

## 10. Accessibility rules

- Text contrast must meet WCAG AA where applicable.
- All controls must be keyboard accessible.
- Focus indicators must be visible.
- Use semantic headings and landmarks.
- Images need appropriate alt text; decorative images use empty alt.
- Do not convey essential information only through animation or color.
- Respect `prefers-reduced-motion`.
- Avoid flashing effects.
- Ensure forms have labels and understandable errors.

## 11. Design QA checklist

- Consistent color and typography tokens.
- No clipped headings or CTAs.
- No text over visually noisy areas.
- Buttons have all interaction states.
- Mobile menu works.
- Cards are usable on touch.
- Contrast checked on actual rendered backgrounds.
- Reduced-motion mode reviewed.
- Layout checked at narrow and wide viewports.
