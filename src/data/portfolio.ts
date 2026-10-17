export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  highlights: string[];
  artwork: 'interface' | 'structure' | 'systems';
  placeholder?: boolean;
  url?: string;
  sourceUrl?: string;
};

export const profile = {
  name: 'Lawrence Ramirez',
  focus: 'Full-Stack Software Engineer & AI Systems Developer',
  introduction:
    'I design and build resilient web applications, edge computer vision pipelines, and high-performance interactive digital experiences with clean system architecture and strict type safety.',
  about:
    'I am a software engineer focused on building robust full-stack applications, biometric systems, and real-time intelligent platforms. My projects span edge-computing computer vision pipelines for agricultural quality control, public administration civic portals, biometric attendance trackers, student government resource management, and accessible design systems. I prioritize maintainable architectures, test-driven validation, and software that delivers tangible real-world value.',
  approach:
    'Methodical, pragmatic, and quality-driven. I believe in writing clear code, choosing minimal dependencies, enforcing strict type boundaries, and building responsive interfaces that comply with WCAG 2.1 AA accessibility standards.',
  contact:
    'Open to discussing engineering opportunities, full-stack architecture, machine learning applications, or collaborative technology projects. Feel free to connect.',
  email: 'lawrenceramirez626@gmail.com',
  socialLinks: [
    { label: 'GitHub Profile', url: 'https://github.com/RoronoaZoro1206' },
    { label: 'BananaVision', url: 'https://github.com/BlackShark404/BananaVision' },
    {
      label: 'Cebu City Gov',
      url: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
    },
    {
      label: 'Fingerprint Attendance',
      url: 'https://github.com/RoronoaZoro1206/Fingerprint-Scanner-Attendance',
    },
    {
      label: 'SSG Equipment Tracker',
      url: 'https://github.com/RoronoaZoro1206/Equipment-Borrowing-Tracker-System-for-SSG',
    },
    {
      label: 'NCIP Region VII Tracker',
      url: 'https://github.com/RoronoaZoro1206/NCIP-REGION7-Indigenous-People-Information-and-Tracker',
    },
  ],
};

export const projects: Project[] = [
  {
    id: 'project-01',
    title: 'BananaVision — Banana Classification & Spoilage Prediction System',
    description:
      'A full-stack intelligent agricultural quality system combining computer vision (YOLO26) with machine learning (Random Forest Regression) and IoT environmental telemetry (Arduino + DHT22). Features real-time defect classification, spoilage prediction, PostgreSQL / TimescaleDB hypertable telemetry, WebSockets, and thermal receipt printing.',
    category: 'Computer Vision & Edge Systems',
    technologies: [
      'Python',
      'TypeScript',
      'FastAPI',
      'React 19',
      'YOLO26',
      'Scikit-Learn',
      'PostgreSQL',
      'TimescaleDB',
      'Computer Vision',
      'IoT & Hardware Telemetry',
    ],
    highlights: [
      'Real-time YOLO26 defect detection with dual confidence thresholds',
      'IoT environmental telemetry streamed to PostgreSQL TimescaleDB',
      'High-speed automated ESC/POS thermal receipt printing',
    ],
    artwork: 'interface',
    url: 'https://github.com/BlackShark404/BananaVision',
    sourceUrl: 'https://github.com/BlackShark404/BananaVision',
  },
  {
    id: 'project-02',
    title: 'Cebu City Government Portal Replica',
    description:
      'A turnkey municipal civic administration platform for the City Government of Cebu built with native PHP and PostgreSQL (with zero-config SQLite fallback). Features an authenticated Citizen Portal, appointment booking, a Transparency Full Disclosure Board with audited financial reports, threaded citizen discussion feeds, and WCAG 2.1 AA accessibility.',
    category: 'Civic Tech & Public Services',
    technologies: [
      'PHP',
      'JavaScript',
      'PHPMailer',
      'PostgreSQL',
      'SQLite',
      'Civic Tech',
      'Role-Based Access Control (RBAC)',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
    ],
    highlights: [
      'Turnkey authenticated Citizen Portal with appointment scheduling',
      'Hardened against OWASP CSRF/XSS with BCrypt (cost 12) authentication',
      'Multi-engine database architecture with seamless SQLite fallback',
    ],
    artwork: 'structure',
    url: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
  },
  {
    id: 'project-03',
    title: 'Biometric Fingerprint Attendance & Verification System',
    description:
      'An enterprise biometric attendance and identity verification platform integrating ZKTeco hardware fingerprint scanners with auto-detection. Built with ASP.NET Core (.NET 9) and PostgreSQL (EF Core), featuring BCrypt.Net cryptographic security, SignalR real-time scanning feedback, duplicate fingerprint prevention, and unified audit logs.',
    category: 'Biometrics & Hardware Integration',
    technologies: [
      'C#',
      'TypeScript',
      'ASP.NET Core',
      'Entity Framework Core',
      'ZKTeco SDK',
      'SignalR',
      'PostgreSQL',
      'Biometric Identification',
      'Hardware Integration',
      'Role-Based Access Control (RBAC)',
    ],
    highlights: [
      'Native ZKTeco C# wrapper integration with hot-plug auto-detection',
      'SignalR real-time scanning feedback and attendance notifications',
      'Cryptographic duplicate fingerprint prevention and audit unification',
    ],
    artwork: 'systems',
    url: 'https://github.com/RoronoaZoro1206/Fingerprint-Scanner-Attendance',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Fingerprint-Scanner-Attendance',
  },
  {
    id: 'project-04',
    title: 'SupremeShare — SSG Equipment Borrowing Tracker System',
    description:
      'An asset borrowing and resource lifecycle tracking platform engineered for Supreme Student Government (SSG) campus operations. Built on ASP.NET Core (.NET 8) and PostgreSQL with Entity Framework Core, featuring multi-tier RBAC, guided borrowing workflows, real-time SignalR notifications, damage penalty computation, and EPPlus Excel reporting.',
    category: 'Resource Management & Inventory',
    technologies: [
      'C#',
      'JavaScript',
      'ASP.NET Core',
      'Entity Framework Core',
      'SignalR',
      'EPPlus',
      'PostgreSQL',
      'Inventory Tracking',
      'Role-Based Access Control (RBAC)',
    ],
    highlights: [
      'Multi-tier RBAC workflows tailored for campus operations',
      'Real-time overdue warnings and damage penalty calculations',
      'Automated EPPlus Excel spreadsheet reports and audit logging',
    ],
    artwork: 'structure',
    url: 'https://github.com/RoronoaZoro1206/Equipment-Borrowing-Tracker-System-for-SSG',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Equipment-Borrowing-Tracker-System-for-SSG',
  },
  {
    id: 'project-05',
    title: 'NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker',
    description:
      'A database management and beneficiary tracking platform developed for the National Commission on Indigenous Peoples (NCIP) Region VII. Powered by a PostgreSQL relational store, it automates educational scholarship applications, applicant qualification pipelines, automated SMTP email status dispatch (PHPMailer), and PhpSpreadsheet reporting.',
    category: 'Government Informatics & Database Systems',
    technologies: [
      'PHP',
      'JavaScript',
      'Chart.js',
      'PHPMailer',
      'PhpSpreadsheet',
      'PostgreSQL',
      'Government Informatics',
      'Data Visualization',
    ],
    highlights: [
      'PostgreSQL relational schema modeling scholarship pipeline records',
      'Automated SMTP applicant status notifications via PHPMailer',
      'Interactive Chart.js demographic and disbursement visual analytics',
    ],
    artwork: 'interface',
    url: 'https://github.com/RoronoaZoro1206/NCIP-REGION7-Indigenous-People-Information-and-Tracker',
    sourceUrl:
      'https://github.com/RoronoaZoro1206/NCIP-REGION7-Indigenous-People-Information-and-Tracker',
  },
  {
    id: 'project-06',
    title: 'Light Editorial Developer Portfolio',
    description:
      'A responsive light editorial portfolio built with React 19, TypeScript, and authored CSS design tokens. Engineered with an autonomous tri-tool AI engineering knowledge system (Graphify AST graph, Obsidian vault, and ICM SQLite memory) with automated Playwright and axe-core accessibility auditing.',
    category: 'Frontend Architecture & Design Systems',
    technologies: [
      'TypeScript',
      'React 19',
      'Vite',
      'Playwright',
      'Axe-Core',
      'SQLite',
      'Design Systems',
      'Web Accessibility (WCAG 2.1 AA)',
      'Tri-Tool AI Knowledge System',
    ],
    highlights: [
      'Pure authored CSS design tokens with zero external font CDN tracking',
      'Autonomous tri-tool AI engineering system (Graphify, Obsidian, ICM)',
      '100% WCAG 2.1 AA compliance with automated Playwright audits',
    ],
    artwork: 'systems',
    url: 'https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio',
  },
];

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'PHP', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Libraries',
    items: [
      'React 19',
      'FastAPI',
      'ASP.NET Core',
      'Entity Framework Core',
      'YOLO26',
      'Scikit-Learn',
      'ZKTeco SDK',
      'SignalR',
      'Chart.js',
      'PHPMailer',
      'PhpSpreadsheet',
      'EPPlus',
      'Playwright',
      'Axe-Core',
      'Vite',
    ],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'TimescaleDB', 'SQLite'],
  },
  {
    label: 'Methodologies & Concepts',
    items: [
      'Computer Vision',
      'IoT & Hardware Telemetry',
      'Biometric Identification',
      'Hardware Integration',
      'Role-Based Access Control (RBAC)',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Inventory Tracking',
      'Government Informatics',
      'Data Visualization',
      'Design Systems',
      'Tri-Tool AI Knowledge System',
    ],
  },
];
