import type { SkillCategory } from '../types/portfolio';

/**
 * ============================================================================
 * TECHNICAL EXPERTISE DATA — EDIT WITH YOUR VERIFIED SKILLS
 * ============================================================================
 * Blueprint rule: "Only display technologies that you have actually learned."
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages used for coursework, algorithms, and application logic.',
    items: [
      {
        name: 'C',
        description: 'Procedural programming, pointers, memory fundamentals, and problem solving.',
        practicalUsage: 'Core CS labs & foundational DSA implementations',
        levelLabel: 'Comfortable',
      },
      {
        name: 'Python',
        description: 'Clean scripting, automation, backend services, and AI/ML prototyping.',
        practicalUsage: 'Backend APIs, computer vision scripts, and algorithmic tasks',
        levelLabel: 'Core',
      },
      {
        name: 'Java',
        description: 'Object-oriented design, collections, and structured software modeling.',
        practicalUsage: 'OOP coursework and algorithmic problem solving',
        levelLabel: 'Comfortable',
      },
      {
        name: 'JavaScript',
        description: 'Modern ES6+ asynchronous logic, DOM behavior, and web interactivity.',
        practicalUsage: 'Client-side logic and Node.js services',
        levelLabel: 'Core',
      },
      {
        name: 'TypeScript',
        description: 'Static typing, strict interfaces, and scalable frontend architecture.',
        practicalUsage: 'Production React applications including this portfolio',
        levelLabel: 'Comfortable',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Crafting responsive, accessible, motion-enhanced user interfaces.',
    items: [
      {
        name: 'HTML5',
        description: 'Semantic document landmarks, accessible forms, and SEO structure.',
        practicalUsage: 'Accessible page layouts across all web projects',
        levelLabel: 'Core',
      },
      {
        name: 'CSS3',
        description: 'Grid, Flexbox, custom properties, fluid clamp typography, and transitions.',
        practicalUsage: 'Editorial layout systems and responsive UI polish',
        levelLabel: 'Core',
      },
      {
        name: 'React',
        description: 'Component composition, hooks, client-side routing, and state management.',
        practicalUsage: 'Single-page applications and interactive dashboards',
        levelLabel: 'Core',
      },
      {
        name: 'Tailwind CSS',
        description: 'Utility-first styling with design tokens and responsive breakpoints.',
        practicalUsage: 'Rapid, consistent editorial design systems',
        levelLabel: 'Core',
      },
      {
        name: 'GSAP & Lenis',
        description: 'Timeline choreography, ScrollTrigger reveals, and smooth scroll physics.',
        practicalUsage: 'Interactive storytelling and editorial motion systems',
        levelLabel: 'Practicing',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Building structured APIs, data validation, and server logic.',
    items: [
      {
        name: 'Node.js',
        description: 'Event-driven JavaScript runtime for server-side tooling and APIs.',
        practicalUsage: 'REST services and full-stack project backends',
        levelLabel: 'Comfortable',
      },
      {
        name: 'Express.js',
        description: 'Lightweight middleware, routing, and API endpoint architecture.',
        practicalUsage: 'Backend APIs for full-stack web apps',
        levelLabel: 'Comfortable',
      },
      {
        name: 'FastAPI',
        description: 'High-performance Python APIs with typed schemas and auto-docs.',
        practicalUsage: 'Serving Python/ML workflows over HTTP',
        levelLabel: 'Practicing',
      },
      {
        name: 'REST APIs',
        description: 'Resource design, HTTP status semantics, auth flows, and JSON contracts.',
        practicalUsage: 'Frontend-to-backend communication across projects',
        levelLabel: 'Comfortable',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Keep only the database engines you have actually used in projects.',
    items: [
      {
        name: 'SQL / Relational DBs',
        description: 'Normalized schemas, joins, indexing fundamentals, and ACID transactions.',
        practicalUsage: 'Academic DBMS labs & structured application storage',
        levelLabel: 'Comfortable',
      },
      {
        name: 'MongoDB',
        description: 'Document modeling and flexible schema queries for JavaScript stacks.',
        practicalUsage: 'Full-stack Node.js prototypes (verify/update per project)',
        levelLabel: 'Practicing',
      },
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Fundamentals',
    subtitle: 'Theoretical foundations behind reliable, performant engineering.',
    items: [
      {
        name: 'Data Structures & Algorithms',
        description: 'Trees, graphs, dynamic programming, complexity analysis, and problem solving.',
        practicalUsage: 'Technical interview prep & algorithmic efficiency',
        levelLabel: 'Core',
      },
      {
        name: 'Object-Oriented Programming',
        description: 'Encapsulation, abstraction, polymorphism, and clean class hierarchies.',
        practicalUsage: 'Maintainable software design across Java, Python, and TypeScript',
        levelLabel: 'Core',
      },
      {
        name: 'Database Management Systems',
        description: 'Relational algebra, ER modeling, normalization, and query optimization.',
        practicalUsage: 'Designing clean data models for full-stack apps',
        levelLabel: 'Comfortable',
      },
      {
        name: 'Operating Systems',
        description: 'Processes, threads, scheduling, deadlocks, and memory management.',
        practicalUsage: 'Understanding concurrency and system performance',
        levelLabel: 'Comfortable',
      },
      {
        name: 'Computer Networks',
        description: 'TCP/IP, HTTP/HTTPS, DNS, routing, and client-server communication.',
        practicalUsage: 'Debugging network requests, CORS, and web latency',
        levelLabel: 'Comfortable',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools & Platforms',
    subtitle: 'Everyday workflow utilities for shipping, testing, and deployment.',
    items: [
      {
        name: 'Git & GitHub',
        description: 'Branching workflows, pull requests, conflict resolution, and collaboration.',
        practicalUsage: 'Version control across all personal & team repositories',
        levelLabel: 'Core',
      },
      {
        name: 'VS Code',
        description: 'TypeScript debugging, extensions, linting, and productive editor workflows.',
        practicalUsage: 'Primary development environment',
        levelLabel: 'Core',
      },
      {
        name: 'Postman',
        description: 'API endpoint testing, payload validation, and environment collections.',
        practicalUsage: 'Verifying REST endpoints before frontend integration',
        levelLabel: 'Comfortable',
      },
      {
        name: 'Linux',
        description: 'Shell navigation, permissions, process management, and dev environments.',
        practicalUsage: 'CLI workflows and deployment environments',
        levelLabel: 'Practicing',
      },
      {
        name: 'Vercel',
        description: 'Zero-config frontend deployments, previews, and environment configuration.',
        practicalUsage: 'Hosting React/Vite web applications',
        levelLabel: 'Comfortable',
      },
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  {
    topic: 'System Design & Scalable Architectures',
    detail: 'Studying caching, rate limiting, and clean service boundaries for full-stack apps.',
  },
  {
    topic: 'Applied AI & Computer Vision Workflows',
    detail: 'Integrating lightweight Python inference APIs cleanly into responsive web interfaces.',
  },
  {
    topic: 'Web Performance & Accessibility Engineering',
    detail: 'Targeting 90+ Lighthouse metrics, zero CLS, and inclusive keyboard/motion experiences.',
  },
  {
    topic: 'Open-Source Contribution Workflows',
    detail: 'Reading real-world TypeScript/React codebases and preparing meaningful pull requests.',
  },
];

