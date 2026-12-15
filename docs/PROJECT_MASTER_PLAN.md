# NEXORA — Complete Project Master Plan

**Brand:** NEXORA  
**Tagline:** Beyond Digital. Beyond Ordinary.  
**Project type:** Premium digital agency website  
**Creative direction:** Immersive, colorful futuristic 3D experience  
**Signature visual:** One recurring 3D dragon, present throughout the experience  
**Quality ambition:** Awwwards / FWA-level craft; awards are an aspiration, never a promised outcome  
**Workflow:** AI-agent-assisted, human-directed  
**Primary development device:** Windows 11 Motorola laptop, Intel CPU, 16 GB RAM, 256 GB storage, Intel integrated graphics

## 1. Project objective

Build a distinctive, high-quality agency website that introduces NEXORA, explains its services, showcases verified work, and generates qualified enquiries. The website should feel like one coherent interactive world, not a template with decorative effects.

## 2. Locked brand and experience decisions

- Brand name: NEXORA.
- Tagline: Beyond Digital. Beyond Ordinary.
- Full immersive 3D is the target experience.
- A single signature dragon is the recurring centerpiece throughout the website.
- Color direction: futuristic colorful, using multiple vibrant hues over a dark foundation.
- Dragon is a brand/storytelling element, not a replacement for content.
- The website must remain usable when 3D is unavailable or motion is reduced.
- AI agents perform bounded research, design, coding, asset evaluation, testing, and optimization tasks.
- The owner retains final approval for creative direction, spending, publishing, and deployment.

## 3. Recommended website structure

1. Intro / Hero
2. About NEXORA
3. Services
4. Selected Work
5. Process / Approach
6. Contact
7. Footer

Primary navigation: Home, About, Services, Work, Contact.

## 4. Recommended technology decisions

- React + Vite + TypeScript.
- Tailwind CSS.
- Three.js through React Three Fiber.
- Drei only where it provides useful helpers.
- GSAP + ScrollTrigger for choreographed animation.
- Lenis only if testing confirms it does not harm native scrolling, accessibility, or performance.
- GLB/glTF for 3D delivery.
- Git + GitHub for version control.
- Netlify is the preferred initial static deployment candidate, subject to build and form requirements.

These are approved starting defaults. Versions must be checked at implementation time. Avoid unnecessary dependencies.

## 5. All-phase execution map

| Phase | Name | Main outcome | Approval gate |
|---|---|---|---|
| 1 | Foundation & creative direction | Project brief and locked identity | G1: Creative direction |
| 2 | Research & experience strategy | Reference board, user journey, storyboard | G2: Storyboard |
| 3 | Design system & wireframes | Responsive design system and layouts | G3: Design |
| 4 | 3D asset & technical prototype | Dragon asset route and working scene proof | G4: 3D prototype |
| 5 | Core website development | Functional responsive site | G5: Core build |
| 6 | Immersive motion & interaction | Integrated dragon and animation system | G6: Experience |
| 7 | QA, accessibility & performance | Tested production candidate | G7: Release candidate |
| 8 | Launch & award preparation | Live site and submission-ready case study | G8: Launch |

## 6. Truth and trust rules

- Never invent client names, testimonials, awards, metrics, project results, or business credentials.
- Self-initiated work must be labeled as a concept project.
- Verify commercial usage rights for models, textures, fonts, audio, and images.
- Do not publish private client material without permission.
- Do not claim an award has been won unless it has actually been awarded.
- Do not claim performance scores until they have been measured.

## 7. Global definition of done

- Clear agency positioning and readable content.
- Responsive behavior on desktop, tablet, and mobile.
- Navigation and contact flow work.
- Dragon is visually coherent and does not block content.
- Reduced-motion and no-WebGL fallbacks work.
- Keyboard navigation and visible focus states work.
- No critical runtime or build errors.
- Assets have documented sources and licenses.
- Performance measured on target laptop and representative mobile device.
- SEO basics and social metadata are configured.
- Deployment and rollback instructions are documented.

## 8. Owner approvals required

Owner approval is required before:
- Purchasing any asset, font, subscription, domain, or service.
- Using any asset with unclear license terms.
- Publishing client names, logos, work, testimonials, or contact details.
- Adding analytics, tracking, a backend, or third-party form service.
- Changing brand identity or approved visual direction.
- Sending outreach messages or contacting customers.
- Deploying or replacing the public website.

## 9. How to use this project package

Read `README.md`, then `PROJECT_MASTER_PLAN.md`, then `MASTER_DECISION_REGISTER.md`. Each phase decision file defines its chosen defaults, non-goals, acceptance criteria, and items requiring owner approval.

AI agents must not treat a proposed decision as owner-approved unless it is explicitly marked **LOCKED** or **OWNER APPROVED**.
