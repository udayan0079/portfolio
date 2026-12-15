export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'flutter' | 'fullstack';
  subtitle: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  thumbnail?: string;
  screenshots?: ProjectScreenshot[];
  mockupType: 'smartvote' | 'craftybay' | 'expense' | 'uduchat' | 'bdmap' | 'weatherlog';
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'code' | 'smartphone' | 'layers' | 'server' | 'database' | 'wrench';
  items: string[];
}

export const PROFILE = {
  brand: 'Udayan.',
  fullName: 'Md. Muhaiminur Rahman Udayan',
  shortName: 'Udayan',
  role: 'Junior Flutter Developer',
  headlineTop: 'FLUTTER &',
  headlineBottom: 'MOBILE DEVELOPER',
  heroBio:
    'I build reliable cross-platform mobile and full-stack applications combining clean Flutter architectures, responsive interfaces, and scalable REST API & database integrations.',
  location: 'Dhaka, Bangladesh',
  timezone: 'GMT+6',
  phoneDisplay: '+880 1834-900891',
  phoneHref: 'tel:+8801834900891',
  whatsappHref: 'https://wa.me/8801834900891',
  email: 'mruyo23@gmail.com',
  github: 'https://github.com/udayan0079',
  linkedin: 'https://www.linkedin.com/in/muhaiminur-udayan/',
  telegram: 'https://t.me/Udayan007',
  resumePdfUrl: '/Md_Muhaiminur_Rahman_Udayan_CV.pdf',
  resumeDocxUrl: '/Md_Muhaiminur_Rahman_Udayan_CV.docx',
  avatarUrl: '/avatar.jpg',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_CODE_LINES = [
  'final developer = {',
  '  "name": "Md. Muhaiminur Rahman Udayan",',
  '  "role": "Junior Flutter Developer",',
  '  "location": "Dhaka, Bangladesh",',
  '  "education": "B.Sc. in CSE @ BUBT (2022–2026)",',
  '  "focus": [',
  '    "Cross-Platform Flutter & Dart",',
  '    "Clean Architecture & Provider",',
  '    "REST APIs & Local Persistence",',
  '    "Full-Stack Mobile Integration",',
  '  ],',
  '  "status": "Open to Junior Flutter roles",',
  '};',
];

export const ABOUT_TERMINAL_OUTPUT = [
  '$ dart run about_me.dart',
  '> Loading developer profile...',
  '  Name      : Md. Muhaiminur Rahman Udayan',
  '  Role      : Junior Flutter Developer',
  '  Education : B.Sc. in CSE @ BUBT (2022–2026)',
  '  Stack     : Flutter · Dart · Provider · REST APIs · SQLite · Firebase',
  '  Status    : Ready to build clean, production-grade mobile apps.',
];

export const BENTO_CARDS = [
  {
    eyebrow: 'EDUCATION',
    title: 'CSE @ BUBT',
    description: 'B.Sc. in Computer Science & Engineering undergraduate (2022–2026).',
    icon: 'graduation' as const,
  },
  {
    eyebrow: 'SPECIALIZATION',
    title: 'Flutter & Dart',
    description: 'Clean Architecture, Provider state management, and responsive mobile UIs.',
    icon: 'layers' as const,
  },
  {
    eyebrow: 'BACKEND & DATA',
    title: 'APIs & Storage',
    description: 'REST integration, Firebase, SQLite, Hive, Node.js, and MongoDB.',
    icon: 'cpu' as const,
  },
  {
    eyebrow: 'ENGINEERING FOCUS',
    title: 'Scalable Solutions',
    description: 'Modular folder structures, secure auth flows, and reliable UX.',
    icon: 'rocket' as const,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    items: ['Dart', 'Python (Basic)', 'JavaScript', 'Kotlin'],
  },
  {
    id: 'frameworks',
    title: 'Mobile & Frameworks',
    icon: 'smartphone',
    items: ['Flutter', 'Provider', 'ValueNotifier', 'Jetpack Compose'],
  },
  {
    id: 'architecture',
    title: 'Architecture & Patterns',
    icon: 'layers',
    items: ['Clean Architecture', 'Feature-First Modular', 'MVC / Layered Pattern'],
  },
  {
    id: 'backend',
    title: 'Backend & API Integration',
    icon: 'server',
    items: ['RESTful APIs', 'JSON Parsing', 'Node.js / Express', 'Flask'],
  },
  {
    id: 'database',
    title: 'Databases & Local Storage',
    icon: 'database',
    items: ['Firebase', 'SQLite (sqflite)', 'Hive', 'Shared Preferences', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Postman'],
  },
];

export const EDUCATION_INFO = {
  degree: 'B.Sc. in Computer Science & Engineering (CSE)',
  institution: 'Bangladesh University of Business and Technology (BUBT)',
  location: 'Dhaka, Bangladesh',
  period: '2022 – 2026',
  status: 'Undergraduate',
  summary:
    'Focusing on Software Engineering, Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and cross-platform Mobile & Web Application Development.',
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems (DBMS)',
    'Software Engineering',
    'Object-Oriented Programming',
    'Mobile App Development',
    'Computer Networks',
  ],
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Hindi', level: 'Conversational' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smartvote',
    number: '01',
    title: 'SmartVote',
    category: 'flutter',
    subtitle: 'Real-Time Live Election & Voting App (v2.0.2)',
    description:
      'A Play-Store-ready real-time election platform built with Flutter, Firebase Auth (Google Sign-In & Gmail), and Cloud Firestore — featuring 6-character election codes, Employee/Student ID allowlists, dual transaction locks, SHA-256 receipts, and a 50-language guide.',
    stack: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Cloud Firestore', 'Google Sign-In', 'SHA-256'],
    githubUrl: 'https://github.com/udayan0079/online-voting-app',
    releaseUrl: 'https://github.com/udayan0079/online-voting-app/blob/main/apk/README.md',
    releaseLabel: 'APK v2.0.2',
    screenshots: [
      { src: '/projects/smartvote/04_live_voting.jpg', label: 'Live Voting' },
      { src: '/projects/smartvote/02_join_code.jpg', label: 'Join Code' },
      { src: '/projects/smartvote/03_create_allowlist.jpg', label: 'Allowlist' },
      { src: '/projects/smartvote/05_voted.jpg', label: 'Voted' },
      { src: '/projects/smartvote/01_signin.jpg', label: 'Sign In' },
    ],
    mockupType: 'smartvote',
    highlights: ['6-char election code', 'Firestore transaction lock', 'SHA-256 audit ledger'],
  },
  {
    id: 'craftybay',
    number: '02',
    title: 'CraftyBay E-Commerce',
    category: 'flutter',
    subtitle: 'Modular Flutter Shopping Platform',
    description:
      'A cross-platform Flutter e-commerce application built with layered app, data, and presentation architecture, a custom NetworkCaller HTTP service, 4-digit OTP authentication, wishlist, reviews, and a reactive cart.',
    stack: ['Flutter', 'Dart', 'REST APIs', 'ValueNotifier', 'HTTP'],
    githubUrl: 'https://github.com/udayan0079/E_commerce_app_By_Flutter',
    mockupType: 'craftybay',
    highlights: ['Custom NetworkCaller', 'Clipboard OTP autofill', 'Live API cart sync'],
  },
  {
    id: 'expense-tracker',
    number: '03',
    title: 'Personal Expense Tracker',
    category: 'flutter',
    subtitle: 'Offline-First Finance Manager',
    description:
      'A personal income and expense tracker built with Flutter and SQLite (sqflite), featuring real-time balance summary cards, validated add/edit forms, category tracking, and full persistent CRUD operations.',
    stack: ['Flutter', 'Dart', 'SQLite (sqflite)', 'Intl'],
    githubUrl: 'https://github.com/udayan0079/expense-tracker',
    mockupType: 'expense',
    highlights: ['SQLite singleton storage', 'Dynamic balance totals', 'Full CRUD + filters'],
  },
  {
    id: 'udus-chat',
    number: '04',
    title: "Udu's Chat",
    category: 'flutter',
    subtitle: 'Real-Time Flutter Messaging App (v1.0.6)',
    description:
      'A cross-platform Flutter messaging application powered by Firebase Auth (Google Sign-In & Gmail) and Cloud Firestore — featuring unique User ID search, friend requests, friends-only group chats, swipe-to-reply, edit/delete actions, emoji picker, and live delivery/seen statuses.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Google Sign-In', 'Intl'],
    githubUrl: 'https://github.com/udayan0079/Udu-s-Chat',
    releaseUrl: 'https://github.com/udayan0079/Udu-s-Chat/raw/main/udus-chat.apk',
    releaseLabel: 'APK v1.0.6',
    thumbnail: '/projects/uduchat/thumbnail.png',
    screenshots: [
      { src: '/projects/uduchat/thumbnail.png', label: 'Overview Showcase' },
      { src: '/projects/uduchat/01_chats.png', label: 'Chats Home' },
      { src: '/projects/uduchat/02_search.png', label: 'User Search' },
      { src: '/projects/uduchat/03_friends.png', label: 'Friends & Requests' },
      { src: '/projects/uduchat/04_group.png', label: 'Create Group' },
    ],
    mockupType: 'uduchat',
    highlights: ['Unique User ID & friends', 'Swipe reply & edit/delete', 'Sending → Seen receipts'],
  },
  {
    id: 'bangladesh-map',
    number: '05',
    title: 'Bangladesh Map',
    category: 'fullstack',
    subtitle: 'Interactive GIS Routing Map',
    description:
      'An interactive GIS web map covering all 64 districts and 460+ thanas across Bangladesh with inverse international border masking, OSRM turn-by-turn road routing, travel-time estimation, and instant search.',
    stack: ['JavaScript', 'Leaflet.js', 'OSRM', 'Python'],
    githubUrl: 'https://github.com/udayan0079/Bangladesh-Map',
    liveUrl: 'https://udayan0079.github.io/Bangladesh-Map/',
    mockupType: 'bdmap',
    highlights: ['64 districts & 460+ thanas', 'OSRM road routing', 'Inverse border mask'],
  },
  {
    id: 'weatherlog',
    number: '06',
    title: 'WeatherLog',
    category: 'fullstack',
    subtitle: 'Live Weather Station App',
    description:
      'A Flask web application that looks up live global weather metrics for any city via Open-Meteo Geocoding & Forecast APIs and renders a clean station report card with condition-aware animated SVG icons.',
    stack: ['Python', 'Flask', 'JavaScript', 'CSS3', 'Open-Meteo API'],
    githubUrl: 'https://github.com/udayan0079/weather-log',
    liveUrl: 'https://weather-log-lusa.onrender.com',
    mockupType: 'weatherlog',
    highlights: ['Live Open-Meteo data', 'Animated SVG icons', 'Zero-key city search'],
  },
];
