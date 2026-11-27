import type { ProjectItem } from '../types/portfolio';

/**
 * ============================================================================
 * PROJECTS & CASE STUDIES — EDIT WITH YOUR VERIFIED PROJECTS
 * ============================================================================
 * Blueprint note:
 * "Possible projects to evaluate: Disaster Relief System, Civic Black Swan,
 *  AI Attendance Recognition System. These are candidate projects, not claims
 *  of completed work."
 *
 * Replace each entry's status, description, GitHub URL, live URL, screenshots,
 * and `personalContribution` with your verified project details!
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: 'disaster-relief-system',
    title: 'Disaster Relief System',
    category: 'Full Stack',
    status: 'Completed',
    featured: true,
    year: '2025',
    shortDescription:
      'A coordination platform designed to connect affected regions, volunteers, and relief inventories with real-time priority routing.',
    thumbnail: '/projects/disaster-relief.webp',
    thumbnailFallback: '/projects/disaster-relief.svg',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'REST API'],
    githubUrl: '',
    liveUrl: '',
    overview:
      'A centralized disaster-response coordination system enabling rapid resource requests, shelter visibility, and volunteer dispatch.',
    problemStatement:
      'During emergencies, fragmented communication across spreadsheets and messaging groups slows down matching critical supplies (food, medical kits, shelter capacity) to high-need zones.',
    motivation:
      'Exploring how structured web software and clear priority interfaces can reduce coordination friction during time-critical civic emergencies.',
    proposedSolution:
      'A role-based web platform with structured SOS intake forms, verified inventory tracking, and an actionable dispatch view sorted by urgency and resource availability.',
    systemArchitecture: [
      'Client Layer: React + TypeScript dashboard with role-aware views for citizens, volunteers, and coordinators.',
      'API Layer: REST endpoints handling request triage, supply allocation, and status updates.',
      'Data Layer: Relational/document models tracking zones, inventory counts, and dispatch logs.',
    ],
    keyFeatures: [
      'Structured emergency request intake with urgency categorization.',
      'Real-time resource inventory and shelter capacity overview.',
      'Filterable dispatch queue for volunteers and relief coordinators.',
      'Accessible, low-bandwidth-friendly interface for high-stress usage.',
    ],
    personalContribution: [
      '[EDIT WITH YOUR VERIFIED CONTRIBUTION] Designed the frontend architecture, interactive triage views, and responsive component system.',
      '[EDIT] Implemented request filtering, form validation, and API integration.',
    ],
    teamContext:
      'Clarify here whether this was a solo build or a team project, and specify teammates’ areas vs. your own.',
    technicalImplementation: [
      'Priority-based sorting and filtering across urgent requests and resource availability.',
      'Strict TypeScript interfaces preventing malformed emergency payload submissions.',
    ],
    challengesFaced: [
      'Keeping the UI scannable and calm under dense, rapidly changing operational data.',
      'Handling partial or offline-prone network submissions gracefully.',
    ],
    challengeSolutions: [
      'Used high-contrast editorial typography and clear status badges to separate urgent items.',
      'Added explicit client-side validation and optimistic/retry-friendly submission states.',
    ],
    screenshots: [
      {
        src: '/projects/disaster-relief.svg',
        alt: 'Disaster Relief System interface preview placeholder',
        caption: 'Primary coordination interface (replace with verified screenshot in public/projects/).',
      },
    ],
    futureImprovements: [
      'Offline-first queue synchronization using Service Workers.',
      'Geospatial clustering for regional demand heatmaps.',
    ],
  },
  {
    slug: 'civic-black-swan',
    title: 'Civic Black Swan',
    category: 'Web Development',
    status: 'Completed',
    featured: true,
    year: '2025',
    shortDescription:
      'An analytical civic-resilience interface exploring low-probability, high-impact urban disruptions and preparedness scenarios.',
    thumbnail: '/projects/civic-black-swan.webp',
    thumbnailFallback: '/projects/civic-black-swan.svg',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Data Visualization', 'Python'],
    githubUrl: '',
    liveUrl: '',
    overview:
      'Focused on modeling and presenting civic stress-test scenarios so planners and communities can inspect cascading risks clearly.',
    problemStatement:
      'Rare, high-impact civic disruptions ("black swan" events) are often buried in static PDF reports rather than interactive, inspectable scenario tools.',
    motivation:
      'Translating complex risk signals and multi-factor city readiness indicators into an intuitive editorial web experience.',
    proposedSolution:
      'An interactive scenario explorer combining crisp editorial data cards, disruption timelines, and mitigation checklists.',
    systemArchitecture: [
      'Frontend Presentation: Modular React views for scenario comparison and cascading-impact breakdowns.',
      'Scenario Engine / Data Layer: Structured JSON/API datasets representing disruption triggers and resilience metrics.',
    ],
    keyFeatures: [
      'Interactive scenario cards comparing baseline vs. disruption impact.',
      'Clear breakdown of cascading infrastructure dependencies.',
      'Actionable preparedness checklist per civic domain.',
    ],
    personalContribution: [
      '[EDIT WITH YOUR VERIFIED CONTRIBUTION] Built the interactive frontend layouts, state filtering, and visual storytelling hierarchy.',
    ],
    teamContext:
      'Specify solo or team breakdown here before publishing.',
    technicalImplementation: [
      'Normalized scenario data schema enabling instant client-side comparisons without page reloads.',
    ],
    challengesFaced: [
      'Communicating technical risk models without overwhelming non-technical readers.',
    ],
    challengeSolutions: [
      'Adopted progressive disclosure—high-level summary cards opening into deeper analytical metrics.',
    ],
    screenshots: [
      {
        src: '/projects/civic-black-swan.svg',
        alt: 'Civic Black Swan scenario dashboard placeholder',
        caption: 'Scenario comparison view (replace with verified screenshot in public/projects/).',
      },
    ],
    futureImprovements: [
      'Live open-data API ingestion for regional infrastructure indicators.',
      'Exportable scenario readiness reports.',
    ],
  },
  {
    slug: 'ai-attendance-recognition-system',
    title: 'AI Attendance Recognition System',
    category: 'AI / ML',
    status: 'In Progress',
    featured: true,
    year: '2024',
    shortDescription:
      'A computer-vision attendance workflow using face detection and recognition to automate classroom or lab roll-calls.',
    thumbnail: '/projects/ai-attendance.webp',
    thumbnailFallback: '/projects/ai-attendance.svg',
    techStack: ['Python', 'OpenCV', 'FastAPI', 'React', 'SQL'],
    githubUrl: '',
    liveUrl: '',
    overview:
      'An automated attendance pipeline combining face-embedding matching with an auditable web review log.',
    problemStatement:
      'Manual roll-calls consume valuable lecture time and remain prone to proxy entries or transcription errors in large cohorts.',
    motivation:
      'Applying computer vision fundamentals in Python to build a practical, transparent attendance utility with human-in-the-loop verification.',
    proposedSolution:
      'A pipeline that captures camera frames, extracts facial encodings against enrolled embeddings, logs timestamped attendance, and surfaces confidence scores for review.',
    systemArchitecture: [
      'Vision Module: Python + OpenCV frame capture, face detection, and embedding comparison.',
      'Backend Service: FastAPI endpoints managing student enrollment and attendance records.',
      'Admin Dashboard: Web UI to verify flagged matches and export attendance logs.',
    ],
    keyFeatures: [
      'Real-time face detection and confidence-threshold matching.',
      'Duplicate check prevention within the same session window.',
      'Auditable attendance logs with CSV export support.',
    ],
    personalContribution: [
      '[EDIT WITH YOUR VERIFIED CONTRIBUTION] Implemented the recognition pipeline, threshold tuning, and attendance export workflow.',
    ],
    teamContext:
      'Clearly separate your vision/backend/UI work from any teammates’ work.',
    technicalImplementation: [
      'Euclidean distance / cosine similarity threshold tuning to balance false positives and lighting variance.',
      'Debounced session logging so repeated frames do not generate duplicate entries.',
    ],
    challengesFaced: [
      'Recognition accuracy drops under uneven classroom lighting and partial angles.',
    ],
    challengeSolutions: [
      'Applied frame preprocessing and multi-sample enrollment embeddings per student.',
    ],
    screenshots: [
      {
        src: '/projects/ai-attendance.svg',
        alt: 'AI Attendance Recognition System preview placeholder',
        caption: 'Recognition & verification view (replace with verified screenshot in public/projects/).',
      },
    ],
    futureImprovements: [
      'Liveness / anti-spoofing verification.',
      'Encrypted embedding storage and strict consent controls.',
    ],
  },
];

