# PHASE 5 — CORE WEBSITE DEVELOPMENT

## Objective
Build the complete responsive agency website structure and functional content before layering in the final cinematic motion.

## Decisions

### 5.1 Application
- React + Vite + TypeScript.
- Tailwind CSS.
- Reusable components.
- Semantic HTML for all essential content.
- Separate content data from reusable layout where practical.
- Keep 3D scene code isolated from standard UI.

### 5.2 Section implementation order
1. Global layout and navigation.
2. Hero content and CTA.
3. About.
4. Services.
5. Work.
6. Process.
7. Contact.
8. Footer.
9. Responsive and empty/error states.

### 5.3 Content rules
- Publish only services the owner confirms.
- Use real work or label concept work clearly.
- No fake client logos, testimonials, performance figures, or award claims.
- Use concise plain-language service descriptions.
- CTA labels should be action-oriented.

### 5.4 Contact
- Build accessible form UI and client-side validation.
- Do not claim form submission works until a real submission endpoint/provider is configured and tested.
- Contact email and WhatsApp destination remain OPEN until owner supplies/approves them.
- Any third-party form provider or backend requires owner approval and privacy review.

### 5.5 Code quality
- TypeScript checks.
- Linting and formatting.
- Reusable components without over-abstraction.
- No secrets committed.
- No unrelated rewrites.
- Meaningful Git commits.

## Deliverables
- Responsive site shell.
- All core sections.
- Functional navigation.
- Project/service content structure.
- Contact UI.
- Build and lint report.

## Acceptance criteria
- Every section is present and readable without 3D.
- Links and navigation work.
- Layout adapts to agreed viewport sizes.
- Content is accurate and approved.
- No critical build errors.

## Gate 5
Owner reviews the complete core website before immersive animation integration.
