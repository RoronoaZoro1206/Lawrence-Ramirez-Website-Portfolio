export type RepoLanguageShare = {
  name: string;
  bytes: number;
  percentage: number;
};

export type RepoPreviewSpec = {
  fullName: string;
  defaultBranch: string;
  updatedLabel: string;
  sizeKb: number;
  stars: number;
  license?: string;
  languages: RepoLanguageShare[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  highlights: string[];
  artwork: 'interface' | 'structure' | 'systems';
  image?: string;
  imageWebp?: string;
  imageAlt?: string;
  placeholder?: boolean;
  url?: string;
  sourceUrl?: string;
  syncedFromGitHub?: boolean;
  updatedAtLabel?: string;
  repoPreview?: RepoPreviewSpec;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  placeholder?: boolean;
};

export type EducationItem = {
  id: string;
  degree: string;
  track?: string;
  specialProgram?: string;
  scholarship?: string;
  institution: string;
  period: string;
  location: string;
  mapUrl?: string;
  honors?: string;
  gpa?: string;
  jhsGpa?: string;
  summary: string;
  highlights: string[];
  logo?: string;
  logoWebp?: string;
  logoAlt?: string;
  placeholder?: boolean;
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  program?: string;
  recipient: string;
  issuedDate: string;
  credentialId: string;
  signatory?: string;
  summary: string;
  highlights: string[];
  image: string;
  imageWebp?: string;
  imageAlt: string;
};

export const profile = {
  name: 'Lawrence Ramirez',
  focus: 'BSIT Student & Aspiring Full-Stack / AI Systems Engineer',
  introduction:
    'Information Technology undergraduate at Cebu Technological University – Main Campus designing and building full-stack web applications, edge computer vision pipelines, and biometric hardware systems with clean architecture and strict type safety.',
  about:
    'I am a Bachelor of Science in Information Technology (BSIT) student at Cebu Technological University – Main Campus and an aspiring full-stack and AI systems engineer. Through hands-on academic and independent builds, I have engineered computer vision pipelines for agricultural quality control, municipal civic portals, biometric attendance systems, campus equipment trackers, and accessible web interfaces. I prioritize maintainable architectures, automated testing, and software that solves real operational problems.',
  approach:
    'Methodical, pragmatic, and quality-driven. I believe in writing clear code, choosing minimal dependencies, enforcing strict type boundaries, and building responsive interfaces that comply with WCAG 2.1 AA accessibility standards.',
  contact:
    'Open to OJT / software engineering internships, entry-level developer opportunities, and collaborative full-stack or AI systems projects. Feel free to connect.',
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
    {
      label: 'CebuCare Medical Center',
      url: 'https://github.com/RoronoaZoro1206/CebuCare',
    },
    {
      label: 'PELEC2 Midterm Portfolio',
      url: 'https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm',
    },
    {
      label: 'Monthsary Keepsake',
      url: 'https://github.com/RoronoaZoro1206/monthsary',
    },
  ],
};

export const projects: Project[] = [
  {
    id: 'project-01',
    title: 'BananaVision — Banana Classification & Spoilage Prediction System',
    description:
      'A full-stack intelligent agricultural quality system combining computer vision (YOLO26, PyTorch, OpenCV) with machine learning (Scikit-Learn Random Forest Regression) and IoT environmental telemetry (C++ Arduino + DHT22 via PySerial). Built with FastAPI, SQLAlchemy 2.0, Pydantic, Alembic, and PostgreSQL on the backend, paired with a React 19, TypeScript, Tailwind CSS, Radix UI, Recharts, and Vite frontend verified with Pytest and Playwright.',
    category: 'Computer Vision & Edge Systems',
    technologies: [
      'Python',
      'TypeScript',
      'C++ (Arduino)',
      'FastAPI',
      'React 19',
      'Tailwind CSS',
      'YOLO26',
      'PyTorch',
      'OpenCV',
      'Scikit-Learn',
      'SQLAlchemy',
      'Pydantic',
      'PostgreSQL',
      'Computer Vision',
      'IoT & Hardware Telemetry',
      'Real-Time WebSockets',
    ],
    highlights: [
      'Dual-stage YOLO26, PyTorch & OpenCV multi-camera defect detection pipeline',
      'Arduino DHT22 serial telemetry & VPD spoilage regression persisted via SQLAlchemy and PostgreSQL',
      'Real-time WebSockets synchronization, design systems UI, and automated Windows GDI / macOS CUPS label printing',
    ],
    artwork: 'interface',
    image: '/images/BananaVision.png',
    imageWebp: '/images/BananaVision.webp',
    imageAlt: 'BananaVision banana classification and spoilage prediction system',
    url: 'https://github.com/BlackShark404/BananaVision',
    sourceUrl: 'https://github.com/BlackShark404/BananaVision',
  },
  {
    id: 'project-02',
    title: 'Cebu City Government Portal Replica',
    description:
      'A turnkey municipal civic administration platform for the City Government of Cebu built with native PHP 8, JavaScript, HTML5, CSS3, and Bootstrap 5. Features an authenticated Citizen Portal, interactive Leaflet.js facility mapping, a Transparency Full Disclosure Board, PDO relational persistence with PostgreSQL, PHPMailer dispatch, and Axe-Core verified WCAG 2.1 AA accessibility.',
    category: 'Civic Tech & Public Services',
    technologies: [
      'PHP',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap 5',
      'Leaflet.js',
      'PHPMailer',
      'PostgreSQL',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Geospatial Mapping (GIS)',
      'Design Systems',
    ],
    highlights: [
      'Parameterized PDO relational data layer backed by PostgreSQL persistence',
      'Hardened against OWASP Top 10 (CSRF, XSS, rate limiting, security headers) with BCrypt authentication',
      'Interactive Leaflet.js geospatial facility locator and WCAG 2.1 AA accessible design systems',
    ],
    artwork: 'structure',
    image: '/images/CebuCityReplica.png',
    imageWebp: '/images/CebuCityReplica.webp',
    imageAlt: 'Cebu City Government Portal Replica',
    url: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Cebu-City-Government-Replica-Website',
  },
  {
    id: 'project-03',
    title: 'Biometric Fingerprint Attendance & Verification System',
    description:
      'An enterprise biometric attendance and identity verification platform integrating ZKTeco hardware fingerprint scanners with hot-plug auto-detection. Built with C#, ASP.NET Core (.NET 9), TypeScript, and PostgreSQL (Npgsql & Entity Framework Core), featuring BCrypt.Net cryptographic security, SignalR real-time scan feedback, Chart.js analytics, EPPlus reporting, and unified audit logs.',
    category: 'Biometrics & Hardware Integration',
    technologies: [
      'C#',
      'TypeScript',
      'ASP.NET Core',
      'Npgsql',
      'Entity Framework Core',
      'ZKTeco SDK',
      'SignalR',
      'BCrypt.Net',
      'Chart.js',
      'Bootstrap 5',
      'PostgreSQL',
      'Biometric Identification',
      'Role-Based Access Control (RBAC)',
      'Repository & Service Pattern',
    ],
    highlights: [
      'Native ZKTeco SDK (libzkfpcsharp) C# wrapper with 1:N template matching and hot-plug detection',
      'Real-time SignalR attendance notifications, Chart.js dashboards, and Bootstrap 5 / TypeScript UI',
      'Repository & Service Pattern architecture with Npgsql parameterized queries, BCrypt.Net, and RBAC',
    ],
    artwork: 'systems',
    image: '/images/FingerprintAttendanceSystem.png',
    imageWebp: '/images/FingerprintAttendanceSystem.webp',
    imageAlt: 'Biometric Fingerprint Attendance & Verification System',
    url: 'https://github.com/RoronoaZoro1206/Fingerprint-Scanner-Attendance',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Fingerprint-Scanner-Attendance',
  },
  {
    id: 'project-04',
    title: 'SupremeShare — SSG Equipment Borrowing Tracker System',
    description:
      'An asset borrowing and resource lifecycle tracking platform engineered for Supreme Student Government (SSG) campus operations. Built on C#, ASP.NET Core (.NET 8), JavaScript, and PostgreSQL (Npgsql & Entity Framework Core), featuring multi-tier RBAC, PostgreSQL stored procedures and triggers, real-time SignalR notifications, damage penalty computation, Chart.js analytics, and EPPlus reporting.',
    category: 'Resource Management & Inventory',
    technologies: [
      'C#',
      'JavaScript',
      'ASP.NET Core',
      'Npgsql',
      'Entity Framework Core',
      'SignalR',
      'EPPlus',
      'BCrypt.Net',
      'Chart.js',
      'Bootstrap 5',
      'PostgreSQL',
      'Role-Based Access Control (RBAC)',
      'Stored Procedures & Triggers',
      'Repository & Service Pattern',
      'OWASP Security Hardening',
    ],
    highlights: [
      'PostgreSQL stored procedures, functions, triggers, and RBAC views via Npgsql',
      'Multi-tier Role-Based Access Control (RBAC), rate-limiting middleware, and OWASP security headers',
      'Real-time SignalR overdue alerts, Chart.js utilization analytics, and EPPlus / CSV exports',
    ],
    artwork: 'structure',
    image: '/images/CtuSupremeShareSSG.png',
    imageWebp: '/images/CtuSupremeShareSSG.webp',
    imageAlt: 'SupremeShare — SSG Equipment Borrowing Tracker System',
    url: 'https://github.com/RoronoaZoro1206/Equipment-Borrowing-Tracker-System-for-SSG',
    sourceUrl: 'https://github.com/RoronoaZoro1206/Equipment-Borrowing-Tracker-System-for-SSG',
  },
  {
    id: 'project-05',
    title: 'NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker',
    description:
      'A regional database management, demographic mapping, and scholarship tracking platform developed for the National Commission on Indigenous Peoples (NCIP) Region VII. Powered by PHP, JavaScript, Bootstrap 5, and PostgreSQL with spatial distance queries, featuring Google OAuth 2.0 authentication, Leaflet.js population heatmaps, Chart.js analytics, PHPMailer SMTP dispatch, and PhpSpreadsheet reporting.',
    category: 'Government Informatics & Database Systems',
    technologies: [
      'PHP',
      'JavaScript',
      'Bootstrap 5',
      'Chart.js',
      'Leaflet.js',
      'PHPMailer',
      'PhpSpreadsheet',
      'PostgreSQL',
      'OAuth 2.0 & Session Security',
      'Geospatial Mapping (GIS)',
      'Data Visualization',
    ],
    highlights: [
      'Normalized PostgreSQL schema with spatial point-distance queries and Google OAuth 2.0 login',
      'Interactive Leaflet.js regional demographic heatmaps and Chart.js disbursement analytics',
      'Automated PHPMailer status notifications and styled multi-sheet PhpSpreadsheet (.xlsx) exports',
    ],
    artwork: 'interface',
    image: '/images/NCIP.png',
    imageWebp: '/images/NCIP.webp',
    imageAlt: 'NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker',
    url: 'https://github.com/RoronoaZoro1206/NCIP-REGION7-Indigenous-People-Information-and-Tracker',
    sourceUrl:
      'https://github.com/RoronoaZoro1206/NCIP-REGION7-Indigenous-People-Information-and-Tracker',
  },
  {
    id: 'project-06',
    title: 'CebuCare Medical Center — Healthcare Portal & Appointment System',
    description:
      'A full-stack regional medical center portal built with a zero-bundler vanilla ES-module frontend, formal JavaScript Factory and Symbol-guarded Singleton design patterns, a PWA Service Worker, and interactive Leaflet.js clinic mapping. Powered by a Node.js and Express REST API with Helmet CSP/security headers, Asia/Manila timezone handling, and PostgreSQL (node-postgres) persistence verified via disposable-cluster integration tests.',
    category: 'Healthcare Portal & Frontend Architecture',
    technologies: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express',
      'node-postgres (pg)',
      'Helmet',
      'Leaflet.js',
      'Service Worker',
      'PostgreSQL',
      'Factory & Singleton Patterns',
      'REST API Architecture',
      'Content Security Policy (CSP)',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Geospatial Mapping (GIS)',
    ],
    highlights: [
      'Vanilla ES-module SPA implementing formal Factory (AppointmentFactory, UICardFactory, NotificationFactory) and Symbol-guarded Singleton (AppStore, MapManager, ApiClient) patterns',
      'Express + PostgreSQL (pg) REST API with Asia/Manila TIMESTAMPTZ handling and partial unique indexes preventing double-booked specialist slots',
      'Network-first PWA Service Worker, Helmet CSP hardening, WCAG 2.1 AA compliance, and automated disposable PostgreSQL integration tests',
    ],
    artwork: 'interface',
    image: '/images/CebuCare.png',
    imageWebp: '/images/CebuCare.webp',
    imageAlt: 'CebuCare Medical Center healthcare portal and specialist booking system',
    url: 'https://github.com/RoronoaZoro1206/CebuCare',
    sourceUrl: 'https://github.com/RoronoaZoro1206/CebuCare',
  },
  {
    id: 'project-07',
    title: 'PELEC2 Midterm — Personal Biography & Academic Portfolio',
    description:
      'A dependency-free static biography and academic portfolio engineered with semantic HTML5 landmarks, token-driven responsive CSS3 with dual dark/light editorial themes, and modular vanilla JavaScript interactivity. Features WAI-ARIA keyboard-navigable interest tabs, 95% WebP <picture> asset optimization, strict Content Security Policy and Subresource Integrity headers, and multi-engine Playwright + Axe-Core verification.',
    category: 'Frontend Architecture & Web Standards',
    technologies: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Playwright',
      'Axe-Core',
      'Design Systems',
      'Content Security Policy (CSP)',
      'Web Accessibility (WCAG 2.1 AA)',
    ],
    highlights: [
      'Dual dark/light CSS custom-property theme system with transparent adaptive brand assets and 95% WebP <picture> / image-set() payload reduction',
      'Semantic HTML5 landmarks, WAI-ARIA keyboard tablist, mobile navigation drawer, and strict HTTPS/mailto/tel destination sanitizers',
      'Verified across Chromium, Android touch, Apple WebKit (iOS Safari), and CDP Screen-Reader Accessibility Tree audits with zero WCAG 2.1 AA violations',
    ],
    artwork: 'interface',
    image: '/images/Pelec2Midterm.png',
    imageWebp: '/images/Pelec2Midterm.webp',
    imageAlt: 'PELEC2 Midterm personal biography and academic portfolio hero view',
    url: 'https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm',
    sourceUrl: 'https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm',
  },
  {
    id: 'project-08',
    title: 'Monthsary — Encrypted Anniversary Keepsake, Lightbox & Procedural Bouquet',
    description:
      'A privacy-gated interactive anniversary keepsake engineered with React, TypeScript, Vite, Web Crypto (PBKDF2-SHA256 + AES-256-GCM), and authored CSS design tokens. Protected by an MM/DD/YY keypad vault with progressive lockout, unlocking an Asia/Manila (UTC+08:00) 1st Anniversary countdown & readiness engine, a 3D wax-seal letter archive, a swipe-enabled WebP lightbox with sanitized Spotify embeds, and a procedural HTML5 2D Canvas bouquet of 30 layered roses.',
    category: 'Frontend Architecture & Interactive Media',
    technologies: [
      'TypeScript',
      'HTML5',
      'CSS3',
      'React',
      'Vite',
      'HTML5 Canvas',
      'Playwright',
      'Axe-Core',
      'Web Crypto API (AES-GCM)',
      'Design Systems',
      'Content Security Policy (CSP)',
      'Web Accessibility (WCAG 2.1 AA)',
    ],
    highlights: [
      'Client-side Web Crypto vault (PBKDF2-HMAC-SHA256, 210,000 iterations + AES-256-GCM) with MM/DD/YY keypad gate, progressive lockout, and zero plaintext bundle leakage',
      'Timezone-invariant Asia/Manila (UTC+08:00) 03/30/2027 anniversary readiness state machine, 3D skeuomorphic wax-seal letter archive, and 99.3% lighter WebP swipe lightbox',
      'Procedural HTML5 2D Canvas botanical engine rendering 30 layered roses with DPR scaling, offscreen caching, reduced-motion static bloom, and zero-violation Axe WCAG 2.1 AA audits',
    ],
    artwork: 'interface',
    image: '/images/Monthsary.png',
    imageWebp: '/images/Monthsary.webp',
    imageAlt:
      'Monthsary encrypted anniversary keypad gate with wax-seal monogram and MM/DD/YY input',
    url: 'https://github.com/RoronoaZoro1206/monthsary',
    sourceUrl: 'https://github.com/RoronoaZoro1206/monthsary',
  },
];

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'PHP', 'C++ (Arduino)', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Web Libraries',
    items: [
      'React 19',
      'Node.js',
      'Express',
      'FastAPI',
      'ASP.NET Core',
      'Tailwind CSS',
      'Bootstrap 5',
      'Radix UI',
      'SignalR',
      'SQLAlchemy',
      'Entity Framework Core',
      'Npgsql',
      'node-postgres (pg)',
      'Helmet',
      'Service Worker',
      'HTML5 Canvas',
      'Pydantic',
      'Alembic',
      'BCrypt.Net',
    ],
  },
  {
    label: 'AI, Vision, Hardware & Tooling',
    items: [
      'YOLO26',
      'PyTorch',
      'OpenCV',
      'Scikit-Learn',
      'ZKTeco SDK',
      'PySerial',
      'Leaflet.js',
      'Recharts',
      'Chart.js',
      'PHPMailer',
      'PhpSpreadsheet',
      'EPPlus',
      'Vite',
      'Playwright',
      'Axe-Core',
      'Pytest',
    ],
  },
  {
    label: 'Databases & Storage Engines',
    items: ['PostgreSQL'],
  },
  {
    label: 'Methodologies & Architecture',
    items: [
      'Computer Vision',
      'IoT & Hardware Telemetry',
      'Biometric Identification',
      'Factory & Singleton Patterns',
      'REST API Architecture',
      'Role-Based Access Control (RBAC)',
      'Repository & Service Pattern',
      'Stored Procedures & Triggers',
      'Real-Time WebSockets',
      'Geospatial Mapping (GIS)',
      'OAuth 2.0 & Session Security',
      'Web Crypto API (AES-GCM)',
      'Content Security Policy (CSP)',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Data Visualization',
      'Design Systems',
    ],
  },
];

export const experiences: ExperienceItem[] = [];

export const education: EducationItem[] = [
  {
    id: 'education-01',
    degree: 'Bachelor of Science in Information Technology (BSIT)',
    track:
      'Bachelor of Science in Information Technology (BSIT) · College of Computer, Information and Communications Technology',
    scholarship:
      'CHED TDP-TES Scholar — Commission on Higher Education (Tulong Dunong Program / Tertiary Education Subsidy)',
    institution: 'Cebu Technological University - Main Campus',
    period: '2023 – 2027',
    location: 'Cebu City, Philippines',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Cebu+Technological+University+Main+Campus+M.J.+Cuenco+Ave+Cor+R.+Palma+St+Cebu+City',
    honors: 'CHED TDP-TES Scholar',
    gpa: '1.48 Current GWA',
    summary:
      'Pursuing a Bachelor of Science in Information Technology at Cebu Technological University - Main Campus as a CHED TDP-TES Scholar while maintaining a 1.48 Current GWA (General Weighted Average). Serves as the primary academic and engineering ground where all production software systems and AI builds showcased in this portfolio were architected, developed, and shipped.',
    highlights: [
      'Maintaining a 1.48 Current GWA (General Weighted Average) across software engineering, database systems, and computing coursework (2023 – 2027).',
      'Awardee and active grantee of the CHED TDP-TES Scholarship (Commission on Higher Education – Tulong Dunong Program / Tertiary Education Subsidy).',
      'Primary academic and engineering ground where all production software systems and AI builds showcased in this portfolio were architected, developed, and shipped.',
    ],
    logo: '/ctu-logo.png',
    logoWebp: '/ctu-logo.webp',
    logoAlt: 'Cebu Technological University Official Seal',
  },
  {
    id: 'education-02',
    degree: 'Senior High School (STEM) & Junior High School (SPFL — Spanish Language)',
    track: 'STEM (Science, Technology, Engineering, and Mathematics)',
    specialProgram:
      'SPFL — Special Program in Foreign Language (Spanish Language · JHS 2017 – 2020)',
    institution: 'Don Vicente Rama Memorial National High School',
    period: '2017 – 2023',
    location: 'Cebu City, PH (DepEd - Cebu City)',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Don+Vicente+Rama+Memorial+National+High+School+Macopa+St+Basak+San+Nicolas+Cebu+City',
    honors: 'With High Honors',
    gpa: '97.3% General Average',
    jhsGpa: '96.5% General Average (JHS)',
    summary:
      'Completed Senior High School in the Science, Technology, Engineering, and Mathematics (STEM) strand and Junior High School (2017 – 2020) in the Special Program in Foreign Language (SPFL — Spanish Language) section under the Department of Education – Cebu City Division, graduating With High Honors in both Senior High School (97.3% General Average) and Junior High School (96.5% General Average).',
    highlights: [
      'Graduated With High Honors in Senior High School with a 97.3% General Average (STEM Strand).',
      'Graduated With High Honors in Junior High School with a 96.5% General Average (SPFL — Spanish Language, 2017 – 2020).',
      '2nd Place — Life Science Category Research Presentation (STEM Research).',
      'Consistent Honor Student throughout Junior and Senior High School (2017 – 2023).',
    ],
    logo: '/dvrmnhs-logo.png',
    logoWebp: '/dvrmnhs-logo.webp',
    logoAlt: 'Don Vicente Rama Memorial National High School Official Seal',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'certification-01',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    program: 'Cisco Networking Academy Program',
    recipient: 'Lawrence Ramirez',
    issuedDate: '05 May 2026',
    credentialId: 'fda401a8-5c7c-4dc7-adc1-81a9ca5eea90',
    signatory: 'Lynn Bloomer — Director, Cisco Networking Academy',
    summary:
      'Official certificate of completion awarded to Lawrence Ramirez for completing Introduction to Cybersecurity offered by Networking Academy through the Cisco Networking Academy program.',
    highlights: [
      'Examined global cyber threat landscapes, network vulnerabilities, malware vectors, and social engineering attack surfaces.',
      'Applied core cybersecurity defense principles, confidentiality-integrity-availability (CIA) controls, and organizational security best practices.',
      'Verified Cisco Networking Academy credential (Cert ID: fda401a8-5c7c-4dc7-adc1-81a9ca5eea90 · Completion Date: 05 May 2026).',
    ],
    image: '/certificates/cisco-introduction-to-cybersecurity.png',
    imageWebp: '/certificates/cisco-introduction-to-cybersecurity.webp',
    imageAlt:
      'Cisco Networking Academy — Introduction to Cybersecurity Certificate awarded to Lawrence Ramirez (05 May 2026)',
  },
];
