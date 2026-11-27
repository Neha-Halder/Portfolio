import type { StatMetric } from '../types/portfolio';

/**
 * ============================================================================
 * PERSONAL PROFILE & CONFIGURATION — EDIT YOUR REAL DETAILS HERE
 * ============================================================================
 * Every section across Home, About, Contact, and Footer reads from this file.
 * Replace placeholder copy, links, and metrics with your verified information.
 */
export const PROFILE = {
  name: 'Neha Halder',
  monogram: 'NH',
  roleTitle: 'Computer Science & Engineering Student',
  tagline: 'Developer | Problem Solver | Tech Enthusiast',
  location: 'India',
  availability: {
    statusLabel: 'Open to Internships & Collaborations',
    details: [
      { label: 'Internship Opportunities', status: 'Available (Software / Full-Stack / Frontend)' },
      { label: 'Technical Collaborations', status: 'Open for Hackathons & Open Source' },
      { label: 'Project Discussions', status: 'Always Happy to Connect' },
    ],
  },

  /**
   * HERO & PORTRAIT ASSETS
   * Drop your transparent PNG/WebP portrait into:
   *   public/images/hero-portrait.webp  (or hero-portrait.png)
   * Drop your About page portrait into:
   *   public/images/about-portrait.webp (or about-portrait.jpg / .png)
   * The app checks .webp -> .png -> .jpg -> built-in placeholder automatically!
   */
  assets: {
    heroPortraitCandidates: [
      '/images/hero-portrait.webp',
      '/images/hero-portrait.png',
      '/images/hero-portrait-placeholder.png',
    ],
    aboutPortraitCandidates: [
      '/images/about-portrait.webp',
      '/images/about-portrait.jpg',
      '/images/about-portrait.png',
      '/images/about-portrait-placeholder.png',
    ],
    /**
     * Put your PDF inside public/resume/Neha_Halder_Resume.pdf
     * and flip `resumeReady` to `true` once the file is added.
     */
    resumeUrl: '/resume/resume.pdf',
    resumeReady: true,
  },

  hero: {
    backgroundPrimary: 'DEVELOPER',
    backgroundSecondary: 'NEHA HALDER',
    headlineTop: '',
    headlineBottom: '',
    supportingText:
      "I'm Neha Halder, a Software Engineer with strong skills in full-stack development, problem-solving, and AIML, eager to contribute to innovative projects while continuously learning.",

  },

  homeIntroduction: {
    eyebrow: '01 / Introduction',
    heading: 'Engineering with clarity, curiosity, and craft.',
    // TODO: Replace this draft introduction with your own verified bio
    paragraphs: [
      'I am a Computer Science & Engineering undergraduate focused on building reliable web applications, practical software systems, and intuitive user interfaces.',
      'My interests span frontend engineering, full-stack web architecture, data structures & algorithms, and applying emerging technologies to real-world civic and everyday challenges.',
    ],
  },

  /**
   * QUICK STATISTICS (Section 04 on Homepage)
   * Blueprint rule: "Use only verified numbers."
   * Update these counts to match your verified projects, skills, and events.
   */
  stats: [
    {
      id: 'projects',
      value: 3,
      suffix: '',
      label: 'Projects Featured',
      note: 'Update in src/data/profile.ts with verified completed count',
    },
    {
      id: 'technologies',
      value: 12,
      suffix: '+',
      label: 'Technologies Practiced',
      note: 'Across frontend, backend, CS core & tooling',
    },
    {
      id: 'hackathons',
      value: 3,
      suffix: '',
      label: 'Hackathons Competed',
      note: 'SIH (College Finalist), ISRO & Arduino Hackathons',
    },
    {
      id: 'cgpa',
      value: 9,
      suffix: '.37',
      label: 'Current CGPA',
      note: 'B.Tech Computer Science & Engineering',
    },
  ] satisfies StatMetric[],

  philosophy: {
    eyebrow: '05 / Mindset',
    heading: 'BUILD. LEARN. EXPERIMENT. REPEAT.',
    points: [
      {
        title: 'Learn by Shipping',
        description:
          'Understanding deepens when concepts leave the textbook and face real edge cases, users, and constraints.',
      },
      {
        title: 'Real-World Focus',
        description:
          'Prioritizing problems that matter—from accessibility and civic resilience to everyday developer workflows.',
      },
      {
        title: 'Clean Engineering',
        description:
          'Writing readable, modular code with deliberate visual hierarchy, semantic structure, and thoughtful performance.',
      },
    ],
  },

  about: {
    heroHeading: 'MORE THAN JUST CODE.',
    heroSubheading:
      'Computer Science undergraduate exploring the intersection of software architecture, responsive design, and human-centered problem solving.',
    storyHeading: 'My Story',
    // TODO: Replace with your authentic personal developer story
    storyParagraphs: [
      'My journey into technology began with curiosity about how everyday digital tools work beneath the surface—and quickly turned into a habit of building small projects to test every new concept I learned.',
      'Throughout my Computer Science & Engineering studies, I have been bridging core fundamentals like algorithms, operating systems, and databases with modern web engineering using React, TypeScript, and backend APIs.',
      'Looking ahead, I am excited to contribute to engineering teams through internships, open-source collaboration, and building software that solves tangible problems cleanly.',
    ],
    whatIDo: [
      {
        title: 'Software Development',
        description:
          'Designing modular applications with clear data flow, strong typing, and maintainable architecture.',
        skills: ['TypeScript', 'Python', 'Java', 'Clean Code'],
      },
      {
        title: 'Web Development',
        description:
          'Crafting responsive, accessible, motion-enhanced interfaces with editorial visual discipline.',
        skills: ['React', 'Tailwind CSS', 'GSAP', 'REST APIs'],
      },
      {
        title: 'Problem Solving',
        description:
          'Breaking down ambiguous real-world requirements into structured algorithms and reliable edge-case handling.',
        skills: ['DSA', 'OOP', 'DBMS', 'System Design Basics'],
      },
      {
        title: 'Exploring AI & Emerging Tech',
        description:
          'Experimenting with applied computer vision, intelligent automation, and modern developer tooling.',
        skills: ['Python', 'OpenCV / ML Basics', 'FastAPI', 'Rapid Prototyping'],
      },
    ],
    approach: [
      'Learning by building end-to-end projects rather than passive tutorials.',
      'Understanding the "why" behind frameworks, browser rendering, and data structures.',
      'Writing maintainable, well-documented code that teammates can read effortlessly.',
      'Continuously iterating based on testing, accessibility checks, and feedback.',
    ],
    interests: [
      'Editorial typography & visual layout systems',
      'Hackathons & rapid prototyping',
      'Developer tools & open-source ecosystems',
      'UI motion choreography & micro-interactions',
    ],
  },

  contact: {
    // TODO: Replace with your real email and profile URLs
    email: 'halderneha2015@gmail.com',
    githubUrl: 'https://github.com/neha-halder',
    linkedinUrl: 'https://www.linkedin.com/in/neha-halder',
    otherProfiles: [
      { label: 'LeetCode / Coding Profile', url: 'https://leetcode.com/' },
    ],
    /**
     * REAL FORM DELIVERY SETUP (Blueprint Section 9.3):
     * Option 1 (Recommended): Create a free form at https://formspree.io and paste your endpoint URL:
     *   formspreeEndpoint: 'https://formspree.io/f/your_form_id'
     * Option 2: Or get a free access key at https://web3forms.com and paste it below:
     *   web3formsAccessKey: 'your-access-key'
     * Leave both empty to show an honest configuration notice + direct email option (no fake success).
     */
    formspreeEndpoint: '',
    web3formsAccessKey: '0cea9996-e068-4bf8-b18b-8d27618e3030',
  },

  footer: {
    shortBio:
      'Computer Science & Engineering undergraduate building thoughtful web experiences, practical software, and editorial interfaces.',
    copyrightYear: new Date().getFullYear(),
  },
} as const;

