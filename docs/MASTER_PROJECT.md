# MASTER PROJECT — NEXORA

## 1. Project identity

- **Brand:** NEXORA
- **Category:** Digital services / creative digital agency
- **Tagline:** Beyond Digital. Beyond Ordinary.
- **Website type:** Premium agency website with an immersive 3D experience
- **Creative ambition:** Awwwards / FWA-level quality target
- **Primary visual signature:** A custom or properly licensed futuristic dragon that recurs throughout the website
- **Color direction:** Futuristic colorful; multiple vibrant hues used with discipline against a dark, high-contrast foundation
- **Development approach:** AI-agent-assisted, human-directed

The award target is an ambition, not a guarantee. Never claim that the website has won an award unless an award has actually been granted.

## 2. Product vision

Create a memorable digital destination that introduces NEXORA as a creative, technically capable digital agency. Visitors should experience a coherent visual story rather than a collection of unrelated effects.

The dragon is the recognizable guide and visual anchor. It should evolve with the narrative as the visitor moves through the page: appearing in the hero, subtly accompanying selected sections, reacting to meaningful interactions, and returning in the closing experience. It must not obstruct reading, navigation, or conversion.

## 3. Business objectives

1. Establish a credible and distinctive agency identity.
2. Explain NEXORA's services clearly.
3. Present real projects and capabilities honestly.
4. Generate qualified enquiries through contact and WhatsApp pathways.
5. Demonstrate high-quality design, interaction, engineering, and performance.
6. Create a reusable technical foundation for future client websites.

## 4. Primary audiences

- Small and medium businesses looking for a modern website.
- Founders and local businesses evaluating a digital partner.
- Brands seeking premium web design, development, and digital presentation.
- Creative/technical peers assessing the quality of NEXORA's work.

The site must communicate value quickly to non-technical visitors while rewarding deeper exploration by design-aware visitors.

## 5. Proposed service categories

These are proposed service labels. Publish only services NEXORA is genuinely prepared to deliver.

- Website Design & Development
- UI/UX Design
- E-commerce Experiences
- Branding & Digital Identity
- Interactive 3D Web Experiences
- Website Optimization & Maintenance

Do not publish unsupported claims such as guaranteed sales growth, guaranteed rankings, or a specific number of completed projects.

## 6. Proposed information architecture

### Primary navigation
- Home
- About
- Services
- Work
- Contact

Keep navigation concise. On mobile, provide a clear menu button, visible focus states, and a reliable close action.

### Page/section sequence

1. **Intro / Hero**
   - Brand mark and concise positioning statement.
   - Dragon as the main 3D centerpiece.
   - Primary CTA: Explore Work or Start a Project.
   - Secondary CTA: Discover NEXORA.
   - Provide a skip-intro or reduced-motion path; do not force a long intro.

2. **About**
   - Explain who NEXORA is, how it works, and what makes its approach distinctive.
   - Use the dragon as a visual guide, not as a substitute for meaningful copy.

3. **Services**
   - Present each service with clear outcomes, concise descriptions, and relevant visuals.
   - Avoid vague jargon. Make service scope understandable.

4. **Selected Work**
   - Showcase only real work, authorized client work, or clearly labeled self-initiated concept projects.
   - Each project should include role, challenge, approach, deliverables, and verified outcome where available.
   - Never fabricate clients, metrics, testimonials, or results.

5. **Process / Approach**
   - Explain discovery, design, development, testing, and launch.
   - Set realistic expectations.

6. **Contact**
   - Short enquiry form with validation and privacy-conscious handling.
   - WhatsApp/contact option if the owner confirms the destination number.
   - Clear response expectation only if operationally supportable.

7. **Footer**
   - Brand, navigation, contact channels, social links only when real, copyright year generated appropriately, legal/privacy links if required.

## 7. Experience principles

- One coherent story, not a showcase of unrelated effects.
- Strong hierarchy: visitor understands the agency and next action quickly.
- Motion must communicate, guide, or delight; never animate merely because it is possible.
- 3D should support brand identity and storytelling.
- Text must remain readable over all backgrounds.
- Interaction must be discoverable and usable with mouse, touch, and keyboard where applicable.
- Avoid scroll hijacking and forced cursor behavior.
- The page must work without sound.
- Provide a reduced-motion experience.
- Use a graceful fallback when WebGL is unavailable.

## 8. Device and hardware context

Primary development machine:
- Motorola laptop
- Windows 11
- Intel processor (exact model not yet confirmed)
- 16 GB RAM
- 256 GB internal storage
- Intel integrated graphics

Engineering implications:
- Prefer optimized GLB/glTF assets.
- Avoid unnecessarily large source textures and video files.
- Use compressed textures where supported.
- Load 3D content progressively.
- Keep a static poster/fallback image available.
- Test on the actual laptop and at least one mid-range Android device.
- Do not assume high-end dedicated GPU performance.

## 9. Technical direction — provisional

Preferred starting stack:
- React + Vite
- TypeScript
- Tailwind CSS
- Three.js through React Three Fiber
- Drei for selected helpers
- GSAP + ScrollTrigger for choreographed motion
- Lenis only if it does not compromise native scrolling/accessibility
- Git + GitHub for version control
- Netlify or another suitable static hosting provider for deployment

This is a provisional recommendation, not an immutable requirement. Validate current package compatibility and hosting needs before installation.

Do not add every library by default. Use the smallest set that solves the actual problem. Avoid duplicate animation systems.

## 10. Scope boundaries

### In scope
- Responsive agency website
- Signature dragon-led visual experience
- 3D scene and camera choreography
- Scroll-linked storytelling
- Services, work, about, process, contact
- Contact pathway
- Accessibility and performance work
- SEO fundamentals
- Deployment preparation

### Out of scope unless separately approved
- Full CMS or complex admin dashboard
- User accounts and authentication
- Online payments
- Complex backend/database
- Client portal
- Unsupported claims or fake portfolio entries
- Heavy game-like controls that make the website difficult to use

## 11. Definition of done

The website is not complete until:

- All core sections and navigation work.
- Copy is accurate and approved.
- Real project content is used or concepts are clearly labeled.
- Dragon appears coherently across the experience without harming usability.
- Desktop, tablet, and mobile layouts are checked.
- Keyboard navigation and focus states work.
- Reduced-motion preference is respected.
- WebGL failure has a graceful fallback.
- No critical console errors remain.
- 3D assets have verified usage rights.
- Performance has been measured on target devices.
- Contact paths have been tested end-to-end.
- SEO title, description, social metadata, and favicon are set.
- Deployment and rollback instructions are documented.

## 12. Success measures

Use measurable checks rather than subjective claims:
- Core navigation and enquiry journey complete successfully.
- No critical accessibility blockers in manual review.
- No severe layout issues at agreed breakpoints.
- Performance is measured on desktop and mobile; targets are set after the first prototype.
- 3D experience degrades gracefully on constrained devices.
- Visitors can understand services and contact NEXORA without needing to explore the 3D scene.

## 13. Approval gates

- **Gate 1:** Approve reference board, storyboard, and dragon art direction.
- **Gate 2:** Approve design system and wireframes.
- **Gate 3:** Approve 3D asset and technical prototype.
- **Gate 4:** Approve full page build.
- **Gate 5:** Approve QA and launch.

AI agents may prepare proposals for each gate but must not treat proposals as approved decisions.
