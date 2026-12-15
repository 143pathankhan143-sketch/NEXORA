# TECHNICAL ARCHITECTURE — NEXORA

## 1. Architecture goals

- Deliver an immersive 3D experience without sacrificing usability.
- Keep the application maintainable for AI-assisted development.
- Support responsive layouts and progressive enhancement.
- Avoid unnecessary dependencies and duplicated systems.
- Keep 3D rendering isolated from ordinary content UI.
- Make performance measurable from the first prototype.

## 2. Proposed stack

### Core
- React
- Vite
- TypeScript
- Tailwind CSS

### 3D
- Three.js
- React Three Fiber
- Drei helpers only when useful
- GLB/glTF assets
- Compressed textures where supported

### Motion
- GSAP
- ScrollTrigger
- Lenis only after testing native-scroll compatibility and accessibility

### Tooling
- Git
- GitHub
- ESLint
- Prettier
- TypeScript strict checks
- Browser dev tools
- Lighthouse or equivalent performance audits

Versions must be selected and checked at project setup time. Do not assume a version from an old tutorial.

## 3. Application architecture

Suggested structure:
```text
src/
  app/
    App.tsx
    routes.tsx
  components/
    layout/
    navigation/
    buttons/
    forms/
    ui/
  sections/
    HeroSection.tsx
    AboutSection.tsx
    ServicesSection.tsx
    WorkSection.tsx
    ProcessSection.tsx
    ContactSection.tsx
  scenes/
    DragonScene.tsx
    DragonModel.tsx
    SceneLighting.tsx
    SceneFallback.tsx
  animations/
    heroTimeline.ts
    scrollScenes.ts
    motionPreferences.ts
  hooks/
  data/
  styles/
  utils/
  types/
```

Public assets:
```text
public/
  models/
  textures/
  images/
  videos/
  fonts/
```

Keep content data separate from layout components where practical. Keep 3D scene components separate from HTML content components.

## 4. Rendering model

Recommended approach:
- Use normal React/HTML for navigation, text, forms, service descriptions, and project content.
- Use React Three Fiber for the 3D scene.
- Overlay or position semantic HTML content independently of the 3D canvas.
- Avoid rendering essential text inside the WebGL canvas.
- Keep one primary dragon scene where possible; update camera, pose, lighting, and animation state as sections change.
- Avoid mounting multiple heavy canvases unless profiling proves it is necessary.

## 5. Scene and scroll coordination

Create a small, explicit scene-state model. Example conceptual states:
- `hero`
- `about`
- `services`
- `work`
- `process`
- `contact`

Each state may define:
- Camera position and target.
- Dragon transform/pose.
- Lighting intensity/color.
- Particle visibility/density.
- Environment transition.
- Scroll timeline progress.

Do not let multiple agents create competing scroll controllers. One owner should coordinate the scene timeline.

Prefer a stable scroll-progress signal over repeated DOM queries and ad hoc event listeners. Clean up all listeners, GSAP timelines, and animation frames correctly.

## 6. Performance strategy

### Asset budgets — initial targets, validate by measurement
- Keep the initial critical path small.
- Avoid loading the full dragon and all high-resolution textures before needed.
- Use optimized GLB/glTF.
- Consider mesh compression and texture compression when compatible with the pipeline.
- Limit material count and draw calls.
- Reduce texture resolution for mobile.
- Avoid excessive transparency and overdraw.
- Limit real-time shadows and post-processing.
- Use adaptive device pixel ratio.
- Pause or reduce animation when the tab is hidden or scene is offscreen.
- Lazy-load non-critical sections and assets.

Do not promise a specific FPS or Lighthouse score before testing on target hardware.

### Rendering fallback
- Detect WebGL/context failures safely.
- Provide a static image or lightweight visual fallback.
- Keep all text and navigation available.
- Handle context loss without crashing the page where practical.

## 7. Accessibility and input

- Respect `prefers-reduced-motion`.
- Do not require pointer movement.
- Do not make hover the only way to reveal content.
- Avoid scroll hijacking.
- Keep keyboard focus in semantic HTML.
- Ensure the 3D canvas does not block controls.
- Avoid auto-playing sound.
- Provide pause/skip for long intro animation.

## 8. SEO and content

- Use semantic HTML.
- Unique page title and meta description.
- Open Graph and social metadata.
- Descriptive headings.
- Useful alt text.
- Sitemap and robots configuration as appropriate.
- Avoid hiding essential content in canvas or animation.
- Use real business information and approved contact details only.

## 9. Testing strategy

### Automated
- TypeScript check.
- ESLint.
- Production build.
- Unit/component tests where useful.
- Link and form validation checks where practical.

### Manual
- Windows laptop with Intel integrated graphics.
- Android mid-range device.
- Chrome and at least one additional browser.
- Keyboard-only navigation.
- Reduced-motion setting.
- WebGL unavailable/context-loss fallback.
- Slow network and initial-load behavior.

## 10. Git and deployment

- Keep `main` stable.
- Use feature branches for substantial agent tasks.
- Require a build and review before merge.
- Commit meaningful units of work.
- Do not commit API keys, credentials, private client data, or local environment files.
- Use environment variables for secrets.
- Configure deployment previews if supported.
- Document rollback steps.

Netlify is a possible deployment option for a static Vite build. Confirm build command, publish directory, redirects, environment variables, and form/backend needs before launch.

## 11. Technical decision records

For any significant change, record:
- Decision.
- Context/problem.
- Options considered.
- Chosen option.
- Trade-offs.
- Date and approving person.

Do not silently replace the stack or introduce a large dependency.
