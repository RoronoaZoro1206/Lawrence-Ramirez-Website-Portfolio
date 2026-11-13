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
      'A turnkey municipal civic administration platform for the City Government of Cebu built with native PHP 8, JavaScript, HTML5, CSS3, and Bootstrap 5. Features an authenticated Citizen Portal, interactive Leaflet.js facility mapping, a Transparency Full Disclosure Board, multi-driver PDO persistence (PostgreSQL, MySQL, and self-healing SQLite), PHPMailer dispatch, and Axe-Core verified WCAG 2.1 AA accessibility.',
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
      'SQLite',
      'MySQL',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Geospatial Mapping (GIS)',
      'Design Systems',
    ],
    highlights: [
      'Multi-driver PDO data layer supporting PostgreSQL, MySQL, and portable SQLite (WAL mode)',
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
      'SQL',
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
      'Repository & Service Pattern architecture with Npgsql parameterized SQL, BCrypt.Net, and RBAC',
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
      'SQL',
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
      'SQL',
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
];

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'C#',
      'PHP',
      'SQL',
      'C++ (Arduino)',
      'HTML5',
      'CSS3',
    ],
  },
  {
    label: 'Frameworks & Web Libraries',
    items: [
      'React 19',
      'FastAPI',
      'ASP.NET Core',
      'Tailwind CSS',
      'Bootstrap 5',
      'Radix UI',
      'SignalR',
      'SQLAlchemy',
      'Entity Framework Core',
      'Npgsql',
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
    items: ['PostgreSQL', 'SQLite', 'MySQL'],
  },
  {
    label: 'Methodologies & Architecture',
    items: [
      'Computer Vision',
      'IoT & Hardware Telemetry',
      'Biometric Identification',
      'Role-Based Access Control (RBAC)',
      'Repository & Service Pattern',
      'Stored Procedures & Triggers',
      'Real-Time WebSockets',
      'Geospatial Mapping (GIS)',
      'OAuth 2.0 & Session Security',
      'Web Accessibility (WCAG 2.1 AA)',
      'OWASP Security Hardening',
      'Data Visualization',
      'Design Systems',
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'experience-01',
    role: 'Full-Stack Software Engineer & AI Systems Developer',
    organization: 'Independent Software Engineering & Applied Research',
    period: 'Timeline coming soon',
    location: 'Cebu, Philippines',
    summary:
      'Architecting and delivering full-stack web platforms, edge computer vision pipelines, and hardware-integrated enterprise systems across agricultural quality control, biometric attendance, and civic administration.',
    highlights: [
      'Engineered BananaVision dual-stage YOLO26/PyTorch computer vision and Arduino DHT22 telemetry pipeline with FastAPI, PostgreSQL, and React 19.',
      'Developed enterprise C# ASP.NET Core (.NET 8/9) biometric fingerprint verification and campus asset lifecycle tracking platforms with SignalR and Npgsql.',
      'Delivered OWASP-hardened PHP 8 civic administration and regional scholarship registries with Leaflet.js GIS mapping and WCAG 2.1 AA accessibility.',
    ],
    technologies: [
      'TypeScript',
      'Python',
      'C#',
      'PHP',
      'React 19',
      'FastAPI',
      'ASP.NET Core',
      'PostgreSQL',
    ],
    placeholder: true,
  },
  {
    id: 'experience-02',
    role: 'Systems & Web Application Developer',
    organization: 'Academic & Institutional Software Projects',
    period: 'Timeline coming soon',
    location: 'Cebu, Philippines',
    summary:
      'Designed relational database schemas, role-based access control workflows, and responsive operator interfaces for student government and regional public-sector operations.',
    highlights: [
      'Implemented PostgreSQL stored procedures, triggers, and multi-tier RBAC views for campus equipment borrowing and penalty computation.',
      'Integrated native ZKTeco biometric scanner SDKs and automated spreadsheet/label reporting pipelines (EPPlus, PhpSpreadsheet, GDI/CUPS).',
    ],
    technologies: [
      'C#',
      'JavaScript',
      'SQL',
      'Entity Framework Core',
      'Bootstrap 5',
      'SignalR',
      'ZKTeco SDK',
    ],
    placeholder: true,
  },
];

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
