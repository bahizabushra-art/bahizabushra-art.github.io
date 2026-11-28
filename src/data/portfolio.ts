export type ProjectCategoryFilter = 'All' | 'FinTech' | 'AI' | 'Web Development';

export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectCategoryFilter, 'All'>;
  description: string;
  extendedContext?: string;
  contribution?: string;
  achievement?: string;
  team?: string;
  featured?: boolean;
  /** Populate only when the project's implementation stack is explicitly verified */
  technologies?: string[];
  /** Populate with real URLs when repositories or live demos are public */
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  status: string;
  grade: string;
}

export interface SkillCategoryEntry {
  category: string;
  skills: string[];
}

export interface AchievementEntry {
  distinction: string;
  event: string;
  project?: string;
  team?: string;
  details?: string;
  editableNote?: string;
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  teamOrProgram?: string;
  description: string;
  outcome?: string;
}

export interface WorkshopEntry {
  title: string;
  context: string;
}

export const PERSONAL_INFO = {
  fullName: 'Bahiza Nurin Bushra',
  professionalTitle: 'Software Developer | FinTech & AI Enthusiast',
  heroTagline: 'Building technology that solves real-world problems.',
  heroIntro:
    'Focused on software engineering, financial technology, and intelligent applications that bring clarity and reliability to everyday digital workflows.',
  location: 'Savar, Dhaka, Bangladesh',
  phone: '01763791989',
  phoneHref: 'tel:+8801763791989',
  email: 'bahizanurin@gmail.com',
  githubUrl: 'https://github.com/bahizabushra-art',
  githubDisplay: 'github.com/bahizabushra-art',
  portraitPath: './assets/aistudio/IMG_20250908_000255_edit_600039432902820_ad3aa30e.jpg',
  /**
   * Editable LinkedIn profile URL.
   * Leave empty ('') to keep the LinkedIn link hidden until a real URL is supplied.
   */
  linkedinUrl: '',
  professionalSummary:
    'An Information Technology and Management undergraduate passionate about building practical software solutions, with a growing focus on FinTech, financial technology, and AI-powered applications. Experienced in developing web-based projects and collaborating on technology-driven innovations that address real-world challenges. Interested in creating reliable, efficient, and user-focused software solutions while continuously strengthening technical and problem-solving capabilities. Aspiring to grow as a Software Developer in the FinTech industry.',
  aboutParagraphs: [
    'I am currently pursuing a B.Sc. in Information Technology and Management at Daffodil International University (7th Semester, CGPA 3.94), where my coursework combines software engineering fundamentals with technology management and business systems.',
    'My primary technical interest lies at the intersection of FinTech and practical software development—building structured systems that improve financial transparency, transaction traceability, and operational reliability.',
    'Beyond coursework, I actively build web applications and AI-powered prototypes through university demonstrations, hackathons, and national innovation showcases, collaborating in teams to turn complex real-world problems into working software.',
  ],
};

export const EDUCATION_DATA: EducationEntry[] = [
  {
    institution: 'Daffodil International University',
    degree: 'B.Sc. in Information Technology and Management',
    period: '2024–2028 (Expected)',
    status: 'Current Semester: 7th',
    grade: 'CGPA: 3.94',
  },
  {
    institution: 'Savar Model College',
    degree: 'Higher Secondary Certificate (HSC) — Science',
    period: '2024',
    status: 'Science Stream',
    grade: 'GPA: 4.25/5.00',
  },
  {
    institution: 'Radio Colony Model School',
    degree: 'Secondary School Certificate (SSC) — Science',
    period: '2021',
    status: 'Science Stream',
    grade: 'GPA: 5.00/5.00',
  },
];

export const SKILLS_DATA: SkillCategoryEntry[] = [
  {
    category: 'Programming Languages',
    skills: ['C++', 'Java', 'Python', 'PHP', 'JavaScript'],
  },
  {
    category: 'Web Development',
    skills: ['HTML', 'CSS', 'React.js', 'Node.js'],
  },
  {
    category: 'Database',
    skills: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'XAMPP', 'Power BI'],
  },
];

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: 'traceid-link',
    title: 'TraceID Link',
    subtitle: 'Intelligent FinTech Reconciliation Middleware',
    categoryLabel: 'FinTech · Financial Technology · Software Development',
    filterGroup: 'FinTech',
    featured: true,
    description:
      'An intelligent financial reconciliation solution designed to simplify complex transaction matching through a unique TraceID. It connects related financial records across payment transactions, courier settlements, bank deposits, and returns, making reconciliation more organized, transparent, and traceable.',
    extendedContext:
      'The solution aims to reduce manual reconciliation efforts, identify transaction discrepancies, and provide a unified financial audit trail.',
    contribution: 'Full project development',
    achievement:
      'Finalist — Bangladesh ICT & Innovation Awards 2026 (Pitching Round)',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'nirman-ai',
    title: 'NIRMAN AI',
    subtitle: 'AI-Powered 3D Spatial & Architectural Platform',
    categoryLabel: 'Artificial Intelligence · Spatial Technology',
    filterGroup: 'AI',
    description:
      'An AI-powered platform that explores the integration of artificial intelligence with 3D spatial planning and architectural workflows, aiming to simplify complex design and spatial development processes.',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'cylink-learn',
    title: 'CyLink Learn',
    subtitle: 'AI-Powered Cybersecurity Learning Platform',
    categoryLabel: 'AI · EdTech · Cybersecurity',
    filterGroup: 'AI',
    description:
      'An AI-powered cybersecurity learning platform designed to make cybersecurity education more accessible through personalized learning paths and hands-on practice. It helps learners develop practical cybersecurity knowledge and real-world skills.',
    achievement: 'Champion, Infinity AI BuildFest 2026 — Education Domain',
    team: 'The Tokenizers',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'diu-transport',
    title: 'DIU Transport',
    subtitle: 'Student Transportation Management System',
    categoryLabel: 'Web Application Development',
    filterGroup: 'Web Development',
    description:
      'A web-based transportation management solution designed to simplify student transportation at Daffodil International University. The project focuses on addressing practical transportation challenges through a structured digital system.',
    contribution: 'Frontend and backend development',
    achievement: 'Winner, ITM Web Application Project Demonstration',
    team: 'Marshmallow',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'calen-ai',
    title: 'CalenAI',
    subtitle: 'AI-Powered Smart Scheduling Assistant',
    categoryLabel: 'AI · Productivity · Automation',
    filterGroup: 'AI',
    description:
      'An intelligent scheduling assistant that converts natural-language chat messages into organized calendar events, integrating with Google Calendar to simplify everyday scheduling.',
    achievement: 'Winner, Build With AI Hack Days @ DIU',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
  },
];

export const ACHIEVEMENTS_DATA: AchievementEntry[] = [
  {
    distinction: 'Champion',
    event: 'Infinity AI BuildFest 2026 — Education Domain',
    project: 'CyLink Learn',
    team: 'The Tokenizers',
    details:
      'Won Champion in the Education (EdTech) track at Bangladesh’s AI hackathon (organized by CloudCamp Bangladesh and BRAC University), which drew 3,500+ registered participants and 208 selected finalist teams (1,000+ builders).',
  },
  {
    distinction: 'Finalist',
    event: 'Bangladesh ICT & Innovation Awards 2026',
    project: 'TraceID Link',
    details:
      'Named Finalist for the pitching round, selected from a pool of 450+ applications alongside 130+ shortlisted innovators.',
  },
  {
    distinction: 'Winner',
    event: 'Build With AI Hack Days @ DIU',
    project: 'CalenAI',
    details:
      'Awarded Winner for building a natural-language scheduling assistant integrated with Google Calendar.',
  },
  {
    distinction: 'Winner',
    event: 'ITM Web Application Project Demonstration',
    project: 'DIU Transport',
    team: 'Marshmallow',
    details:
      'Recognized as Winner for full-stack student transportation management built for university commuting needs.',
  },
  {
    distinction: '4th Place',
    event: 'Art of Living Social Project, DIU',
    project: 'Roots of Tomorrow',
    team: 'Green Planet',
  },
  {
    distinction: 'Finalist',
    event: 'Research Project Showcase',
    /**
     * Editable fields for Research Project Showcase project title and event details.
     * Populate `project` and `details` below once verified.
     */
    project: '',
    details: '',
  },
];

export const LEADERSHIP_DATA: LeadershipEntry[] = [
  {
    role: 'Executive Member',
    organization: 'ITM Club',
    teamOrProgram: 'Design Team',
    description:
      'Contributed to student club activities and departmental events as part of the Design Team.',
  },
  {
    role: 'Organizing Team Member',
    organization: 'ITM Summit 2026',
    teamOrProgram: 'Design Team',
    description:
      'Contributed to event organization and design-related activities for ITM Summit 2026.',
  },
  {
    role: 'Team Leader',
    organization: 'Roots of Tomorrow',
    teamOrProgram: 'Art of Living Course, DIU',
    description:
      'Led a student social and environmental project under the Art of Living course at Daffodil International University.',
    outcome: 'Achieved 4th place (Team: Green Planet)',
  },
  {
    role: 'Volunteer',
    organization: 'Chapain Badminton Tournament',
    description: 'Supported tournament-related volunteer activities and event coordination.',
  },
  {
    role: 'Girl Guide',
    organization: 'School Girl Guide Program',
    teamOrProgram: 'Classes 8–9',
    description:
      'Participated in Girl Guide activities during Classes 8–9, building teamwork, discipline, and community responsibility.',
  },
];

export const WORKSHOPS_DATA: WorkshopEntry[] = [
  {
    title: 'MLH Hack Day',
    context: 'Technical Event Participation',
  },
  {
    title: 'MLH GitHub Day',
    context: 'Technical Workshop Participation',
  },
];

export const COMPETENCIES_DATA: string[] = [
  'Problem Solving',
  'Team Collaboration',
  'Communication',
  'Technical Presentation',
  'Project Coordination',
  'Leadership',
  'Creativity',
  'Adaptability',
  'Time Management',
];

export const LANGUAGES_DATA: string[] = ['Bangla', 'English', 'Hindi', 'Urdu'];

export const CONTACT_SECTION_COPY = {
  heading: 'Have an idea worth building?',
  supportingText:
    "I'm always interested in connecting with people, exploring innovative ideas, and collaborating on meaningful technology projects.",
  referencesNote: 'References available upon request.',
};
