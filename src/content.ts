// Phase 5 content data. NOTE: services, projects, and copy here are PROPOSED /
// CONCEPT placeholders — no real clients, metrics, or testimonials are invented.
// Owner must confirm services (C-03) and supply real contact details (C-06).

export type NavLink = { href: string; label: string }

export const NAV_LINKS: NavLink[] = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

export type Service = { title: string; desc: string }

// Proposed services — owner to confirm (C-03).
export const SERVICES: Service[] = [
  {
    title: 'Web Design & Development',
    desc: 'Fast, accessible websites built around your brand and your audience.',
  },
  {
    title: 'UI / UX Design',
    desc: 'Clear interfaces and flows that make complex products feel simple.',
  },
  {
    title: 'E-commerce',
    desc: 'Storefronts and checkout experiences that convert without friction.',
  },
  {
    title: 'Branding & Identity',
    desc: 'Visual systems, logos, and guidelines that stay consistent everywhere.',
  },
  {
    title: 'Interactive 3D',
    desc: 'WebGL and real-time 3D moments that make a brand memorable.',
  },
  {
    title: 'Maintenance & Support',
    desc: 'Ongoing care so your site stays fast, safe, and up to date.',
  },
]

export type ProcessStep = { n: number; title: string; desc: string }

export const PROCESS: ProcessStep[] = [
  {
    n: 1,
    title: 'Discover',
    desc: 'We learn your goals, audience, and constraints before a pixel moves.',
  },
  {
    n: 2,
    title: 'Design',
    desc: 'Directions, wireframes, and a design system you can build on.',
  },
  {
    n: 3,
    title: 'Develop',
    desc: 'Accessible, performant front-end engineering with your stack.',
  },
  {
    n: 4,
    title: 'Test',
    desc: 'Device, performance, and accessibility checks before launch.',
  },
  {
    n: 5,
    title: 'Launch',
    desc: 'Ship, monitor, and iterate with real usage data.',
  },
]

export type Project = {
  title: string
  category: string
  role: string
  desc: string
  tag: 'Concept'
}

// Concept-only showcase cards. No real client work is claimed.
export const PROJECTS: Project[] = [
  {
    title: 'Aurora Commerce',
    category: 'E-commerce',
    role: 'Design + Build',
    desc: 'A calm, conversion-focused storefront concept for a lifestyle brand.',
    tag: 'Concept',
  },
  {
    title: 'Nebula Identity',
    category: 'Branding',
    role: 'Identity System',
    desc: 'A flexible visual system exploring depth, color, and motion.',
    tag: 'Concept',
  },
  {
    title: 'Pulse Dashboard',
    category: 'Product UI',
    role: 'UI / UX',
    desc: 'A data-dense analytics concept kept readable through restraint.',
    tag: 'Concept',
  },
  {
    title: 'Vertex Studio',
    category: 'Portfolio',
    role: 'WebGL + Build',
    desc: 'An immersive portfolio concept with a recurring 3D centerpiece.',
    tag: 'Concept',
  },
]
