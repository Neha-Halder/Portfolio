import type {
  CertificationEntry,
  EducationEntry,
  HackathonEntry,
} from '../types/portfolio';

/**
 * ============================================================================
 * 3 SECTIONS DATA: EDUCATION, HACKATHONS & CERTIFICATIONS
 * ============================================================================
 * Demo examples are pre-filled so the full design is visible right away.
 * Replace any demo text, dates, or URLs below with your real details later.
 */

/**
 * SECTION 01: EDUCATION (Short + CGPA 9.37)
 */
export const EDUCATION: EducationEntry = {
  university: 'Your University / Engineering College',
  degree: 'B.Tech',
  department: 'Computer Science & Engineering',
  cgpa: '9.37',
  duration: '2023 — 2027',
  location: 'India',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
  ],
};

/**
 * SECTION 02: HACKATHONS (Demo Examples — Edit With Your Real Project & Dates)
 */
export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'sih-hackathon',
    event: 'Smart India Hackathon (SIH)',
    date: '2025',
    role: 'Full-Stack & UI Developer',
    project:
      'Demo Example: Engineered a rapid-response web platform during the internal hackathon sprint, presenting the live prototype and architecture to the jury.',
    result: 'College Finalist',
    techStack: ['React', 'TypeScript', 'Node.js', 'REST API'],
    certificateUrl: 'https://github.com/neha-halder',
  },
  {
    id: 'isro-hackathon',
    event: 'ISRO Hackathon',
    date: '2025',
    role: 'Frontend & Data Visualization',
    project:
      'Demo Example: Built an interactive geospatial analytics and monitoring dashboard prototype focused on clean visual interpretation of space & civic datasets.',
    result: 'Participant',
    techStack: ['Python', 'React', 'Data Visualization', 'FastAPI'],
    certificateUrl: 'https://github.com/neha-halder',
  },
  {
    id: 'arduino-hackathon',
    event: 'Arduino Hackathon',
    date: '2024',
    role: 'Embedded Systems & Web UI',
    project:
      'Demo Example: Developed a sensor-driven Arduino hardware prototype paired with a live status interface for automated threshold alerts and monitoring.',
    result: 'Participant',
    techStack: ['Arduino / C++', 'Sensors', 'Serial I/O', 'Web UI'],
    certificateUrl: 'https://github.com/neha-halder',
  },
];

/**
 * SECTION 03: CERTIFICATIONS (Demo Examples — Replace With Your Real Certificates Later)
 */
export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-demo-1',
    name: 'Demo: Responsive Web Design & Modern React',
    issuer: 'Demo Issuer (e.g., freeCodeCamp / Coursera)',
    date: '2025',
    credentialId: 'DEMO-CERT-01',
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    credentialUrl: 'https://github.com/neha-halder',
  },
  {
    id: 'cert-demo-2',
    name: 'Demo: Data Structures & Algorithms in Python / Java',
    issuer: 'Demo Issuer (e.g., NPTEL / Udemy)',
    date: '2024',
    credentialId: 'DEMO-CERT-02',
    skills: ['DSA', 'Problem Solving', 'Complexity Analysis'],
    credentialUrl: 'https://github.com/neha-halder',
  },
  {
    id: 'cert-demo-3',
    name: 'Demo: Introduction to Machine Learning & OpenCV',
    issuer: 'Demo Issuer (e.g., Google / IBM)',
    date: '2024',
    credentialId: 'DEMO-CERT-03',
    skills: ['Python', 'Computer Vision', 'Model Basics'],
    credentialUrl: 'https://github.com/neha-halder',
  },
];

