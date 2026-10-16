export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  artwork: 'interface' | 'structure' | 'systems';
  placeholder: boolean;
  url?: string;
  sourceUrl?: string;
};

export const profile = {
  name: 'Lawrence Ramirez',
  focus: 'Full-Stack Software Engineer & AI Systems Developer',
  introduction:
    'I design and build resilient web applications, edge computer vision pipelines, and high-performance interactive digital experiences with clean system architecture and strict type safety.',
  about:
    'I am a software engineer focused on building robust full-stack applications and real-time intelligent systems. My projects span edge-computing computer vision platforms for agricultural quality control, municipal government web applications, and accessible design systems. I prioritize maintainable architectures, test-driven validation, and software that delivers tangible real-world value.',
  approach:
    'Methodical, pragmatic, and quality-driven. I believe in writing clear code, choosing minimal dependencies, enforcing strict type boundaries, and building responsive interfaces that comply with WCAG 2.1 AA accessibility standards.',
  contact:
    'Open to discussing engineering opportunities, full-stack architecture, machine learning applications, or collaborative technology projects. Feel free to connect.',
  email: 'lawrence.ramirez.dev@gmail.com',
  socialLinks: [
    { label: 'GitHub', url: 'https://github.com/RoronoaZoro1206' },
    { label: 'BananaVision', url: 'https://github.com/BlackShark404/BananaVision' },
    {
      label: 'Cebu City Gov Project',
      url: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
    },
  ],
};

export const projects: Project[] = [
  {
    id: 'project-01',
    title: 'BananaVision — AI Ripeness & Defect Detection System',
    description:
      'An edge-computing computer vision platform for real-time agricultural quality assessment. Integrates multi-camera YOLOv8 inference, TimescaleDB time-series telemetry, automated quality reporting, and an accessible touch-optimized kiosk dashboard.',
    category: 'Computer Vision & Edge Systems',
    technologies: [
      'Python',
      'FastAPI',
      'YOLOv8',
      'React 19',
      'TimescaleDB',
      'WebSockets',
      'PostgreSQL',
    ],
    artwork: 'interface',
    placeholder: false,
    url: 'https://github.com/BlackShark404/BananaVision',
    sourceUrl: 'https://github.com/BlackShark404/BananaVision',
  },
  {
    id: 'project-02',
    title: 'Cebu City Government Portal Replica',
    description:
      'A high-fidelity municipal administration web platform replica designed for accessible civic communication. Features responsive municipal service catalogs, department indices, news updates, and strict WCAG 2.1 AA compliance.',
    category: 'Civic Tech & Public Services',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'Accessibility', 'SEO'],
    artwork: 'structure',
    placeholder: false,
    url: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
  },
  {
    id: 'project-03',
    title: 'Light Editorial Developer Portfolio',
    description:
      'A modern editorial portfolio built with React 19, TypeScript, and authored CSS tokens. Integrates an autonomous tri-tool AI engineering knowledge system (Graphify AST graph, Obsidian vault, and ICM SQLite memory) with automated Playwright and axe-core accessibility auditing.',
    category: 'Frontend Architecture & Design Systems',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Axe-Core', 'Playwright', 'Graphify', 'ICM'],
    artwork: 'systems',
    placeholder: false,
    url: 'https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio',
  },
];

export const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Libraries',
    items: ['React 19', 'FastAPI', 'Vite', 'Node.js', 'Playwright', 'Axe-Core'],
  },
  {
    label: 'Systems & Infrastructure',
    items: ['Git & GitHub', 'PostgreSQL', 'TimescaleDB', 'Docker', 'Linux', 'Graphify'],
  },
];
