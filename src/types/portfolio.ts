export type ProjectCategory =
  | 'Full Stack'
  | 'AI / ML'
  | 'Web Development'
  | 'Software / Algorithms';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: 'Completed' | 'In Progress' | 'Candidate Template';
  featured: boolean;
  year: string;
  shortDescription: string;
  thumbnail: string;
  thumbnailFallback: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Full 15-point case study fields */
  overview: string;
  problemStatement: string;
  motivation: string;
  proposedSolution: string;
  systemArchitecture: string[];
  keyFeatures: string[];
  personalContribution: string[];
  teamContext: string;
  technicalImplementation: string[];
  challengesFaced: string[];
  challengeSolutions: string[];
  screenshots: ProjectScreenshot[];
  futureImprovements: string[];
}

export interface SkillItem {
  name: string;
  description: string;
  practicalUsage: string;
  levelLabel?: 'Core' | 'Comfortable' | 'Practicing' | 'Exploring';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface StatMetric {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  note: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  category: 'Milestone' | 'Learning' | 'Project' | 'Hackathon' | 'Experience' | 'Open Source';
  description: string;
  highlights?: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  position: string;
  duration: string;
  type: 'Internship' | 'Practical Experience';
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface HackathonEntry {
  id: string;
  event: string;
  date: string;
  role: string;
  project: string;
  result: string;
  techStack?: string[];
  certificateUrl?: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string[];
  credentialUrl?: string;
}

export interface EducationEntry {
  university: string;
  degree: string;
  department: string;
  cgpa: string;
  duration: string;
  location: string;
  coursework: string[];
}

