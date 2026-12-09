export const projects = [
  {
    id: 1,
    slug: 'karsa-automotive',
    name: 'Karsa Automotive Flagship',
    category: 'WEBGL & PRODUCT DESIGN',
    role: 'Lead UI/UX & Frontend Engineer',
    year: '2026',
    status: 'SHIPPED',
    deliverables: ['Design System', 'GSAP Choreography', 'Interactive Configurator'],
    stack: ['React', 'Three.js', 'GSAP', 'Lenis'],
    description:
      'An editorial showroom and real-time trim configurator engineered for an electric grand tourer launch, pairing tactile motion with sub-second page transitions.',
    challenge:
      'Traditional automotive configurators feel heavy and cluttered. We stripped the chrome down to a calm gallery canvas where camera angles glide smoothly on scroll.',
    github: 'https://github.com/muhammadgrata30',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85',
  },
  {
    id: 2,
    slug: 'nusa-spatial-atelier',
    name: 'Nusa Spatial Atelier',
    category: 'ARCHITECTURAL MONOGRAPH',
    role: 'UI/UX Designer & Motion Developer',
    year: '2026',
    status: 'SHIPPED',
    deliverables: ['Editorial Direction', 'ScrollTrigger Pinning', 'Custom Typography'],
    stack: ['Next.js', 'GSAP ScrollTrigger', 'Tailwind CSS'],
    description:
      'A digital monograph for a Jakarta-based architectural practice, translating raw travertine textures and spatial proportions into a fluid, print-inspired web experience.',
    challenge:
      'Preserving high-resolution architectural photography while keeping 60fps scroll choreography across desktop and mobile viewports.',
    github: 'https://github.com/muhammadgrata30',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85',
  },
  {
    id: 3,
    slug: 'verve-telemetry-os',
    name: 'Verve Telemetry Console',
    category: 'DESIGN SYSTEM & WEB APP',
    role: 'Frontend Architect',
    year: '2025',
    status: 'PRODUCTION',
    deliverables: ['Component Library', 'Live Data Visualization', 'Micro-interactions'],
    stack: ['React', 'JavaScript', 'Express.js', 'MySQL'],
    description:
      'A high-clarity operational dashboard and component architecture built for real-time fleet logistics, prioritizing typographic hierarchy and zero visual noise.',
    challenge:
      'Condensing dense telemetry streams into an effortless interface without sacrificing precision or responsiveness.',
    github: 'https://github.com/muhammadgrata30',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85',
  },
  {
    id: 4,
    slug: 'sora-editorial-commerce',
    name: 'Sora Ceramic Archive',
    category: 'HEADLESS COMMERCE',
    role: 'Fullstack & UI Developer',
    year: '2025',
    status: 'SHIPPED',
    deliverables: ['Storefront UX', 'Cart Drawer Motion', 'Laravel API'],
    stack: ['Vue.js', 'Laravel', 'MySQL', 'GSAP'],
    description:
      'A calm, tactile e-commerce flagship for small-batch stoneware artisans featuring curtain-reveal galleries and instant inventory filtering.',
    challenge:
      'Making an online storefront feel as unhurried and considered as walking through a physical ceramic gallery.',
    github: 'https://github.com/muhammadgrata30',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=85',
  },
];

export const founderProfile = {
  name: 'Muhammad Grata Herli',
  initials: 'MGH',
  role: 'Creative Technologist, UI/UX Designer & Frontend Engineer',
  location: 'Jakarta, Indonesia',
  coords: '06.20° S · 106.84° E',
  timezone: 'WIB (GMT+7)',
  email: 'Muhammadgrata30@gmail.com',
  availability: 'OPEN FOR SELECT COMMISSIONS · 2026',
  heroManifesto:
    'I bridge structural design clarity with fluid frontend engineering — crafting digital products, interactive brand flagships, and motion systems that feel calm, deliberate, and unmistakably human.',
  metrics: [
    { value: '04+', label: 'YEARS IN DESIGN & CODE' },
    { value: '18+', label: 'DIGITAL SYSTEMS SHIPPED' },
    { value: '60FPS', label: 'MOTION-FIRST ENGINEERING' },
  ],
  chapters: [
    {
      id: '01',
      label: 'ORIGIN',
      heading: 'A foundation built at the intersection of visual craft and systems engineering.',
      body: 'Starting from UI/UX architecture and evolving into fullstack frontend development, I approach every interface as both an editorial artifact and a resilient piece of software. Good design should never fight the browser; it should feel natural at 60 frames per second.',
    },
    {
      id: '02',
      label: 'CRAFT',
      heading: 'Obsessing over typography, pacing, and tactile micro-interactions.',
      body: 'Instead of decorating screens with generic templates, I use Lenis smooth scroll, GSAP ScrollTrigger timelines, and clean component architecture so every transition earns its place and guides attention effortlessly.',
    },
    {
      id: '03',
      label: 'PARTNERSHIP',
      heading: 'Treating every product launch with clarity, speed, and ownership.',
      body: 'Whether collaborating with founders, creative directors, or engineering teams, I deliver end-to-end from Figma systems to production React, Next.js, Vue, and Laravel codebases.',
    },
  ],
  pillars: [
    {
      code: '01',
      title: 'UI/UX & Product Systems',
      desc: 'Editorial layout direction, multi-brand design tokens, interactive prototypes, and accessible component libraries.',
      tools: ['Figma Systems', 'Typographic Grids', 'Design Tokens'],
    },
    {
      code: '02',
      title: 'Frontend & Motion Choreography',
      desc: 'Fluid scroll narratives, pinned timelines, WebGL accents, and hardware-accelerated micro-interactions.',
      tools: ['React / Next.js', 'GSAP + ScrollTrigger', 'Lenis / Three.js'],
    },
    {
      code: '03',
      title: 'Fullstack & Production Architecture',
      desc: 'Clean RESTful backends, relational data modeling, and performance-tuned web applications ready to scale.',
      tools: ['Vue.js', 'Express.js / Laravel', 'MySQL'],
    },
  ],
};

export const techStackGroups = {
  primary: [
    { name: 'REACT', slug: 'react', role: 'UI Architecture' },
    { name: 'NEXT.JS', slug: 'nextdotjs', role: 'SSR & Routing' },
    { name: 'JAVASCRIPT', slug: 'javascript', role: 'Core Language' },
    { name: 'GSAP', slug: 'greensock', role: 'Motion Engine' },
    { name: 'THREE.JS', slug: 'threedotjs', role: '3D & Shaders' },
  ],
  secondary: [
    { name: 'VUE.JS', slug: 'vuedotjs', role: 'Reactive UI' },
    { name: 'TAILWIND', slug: 'tailwindcss', role: 'Utility Tokens' },
    { name: 'EXPRESS.JS', slug: 'express', role: 'API Runtime' },
    { name: 'LARAVEL', slug: 'laravel', role: 'Backend MVC' },
    { name: 'MYSQL', slug: 'mysql', role: 'Relational DB' },
  ],
};

export const socialLinks = [
  { label: 'GITHUB', handle: '@muhammadgrata30', href: 'https://github.com/muhammadgrata30' },
  { label: 'INSTAGRAM', handle: '@muhammadgrataa', href: 'https://instagram.com/muhammadgrataa' },
  { label: 'TIKTOK', handle: '@gratasiiee', href: 'https://tiktok.com/@gratasiiee' },
];
