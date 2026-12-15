export type TabId = 'about' | 'resume' | 'portfolio' | 'contact';

export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'flutter' | 'web';
  kindLabel: string;
  shortCategory: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  cover: string;
  screenshots?: ProjectScreenshot[];
}

export interface ServiceItem {
  id: 'mobile' | 'web' | 'arch' | 'backend';
  title: string;
  description: string;
}

export interface SkillBadge {
  name: string;
  iconKey: string;
}

export const PROFILE = {
  fullName: 'Md. Muhaiminur Rahman Udayan',
  shortName: 'Udayan',
  role: 'Junior Flutter Developer',
  location: 'Mirpur 2, Dhaka, Bangladesh',
  timezoneLabel: 'UTC+06:00',
  phoneDisplay: '+880 1834-900891',
  phoneHref: 'tel:+8801834900891',
  whatsappHref: 'https://wa.me/8801834900891',
  email: 'mruyo23@gmail.com',
  github: 'https://github.com/udayan0079',
  linkedin: 'https://www.linkedin.com/in/muhaiminur-udayan/',
  telegram: 'https://t.me/Udayan007',
  portfolioUrl: 'https://udayan0079.vercel.app',
  resumePdfUrl: '/Md_Muhaiminur_Rahman_Udayan_CV.pdf',
  avatarUrl: '/avatar.jpg',
};

export const NAV_TABS: { id: TabId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  'Junior Flutter Developer and Computer Science & Engineering undergraduate at Bangladesh University of Business and Technology (BUBT), focused on building cross-platform mobile applications with Flutter and Dart alongside practical web software.',
  'I enjoy taking products from clean layered architecture through Firebase authentication, Cloud Firestore synchronization, REST API integration, offline SQLite persistence, and interactive GIS or Flask web tools.',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description:
      'Cross-platform Android and Flutter apps built with responsive layouts, Firebase sync, and release APKs.',
  },
  {
    id: 'web',
    title: 'Web Development',
    description:
      'Interactive mapping interfaces and utility web apps powered by JavaScript, Leaflet.js, Python, and Flask.',
  },
  {
    id: 'arch',
    title: 'Clean Architecture',
    description:
      'Modular separation of data, domain, and presentation layers using Provider and ValueNotifier state flows.',
  },
  {
    id: 'backend',
    title: 'Backend & Storage',
    description:
      'Cloud Firestore transactions, Firebase Auth, custom REST API clients, SQLite (sqflite), Hive, and Shared Preferences.',
  },
];

export const SKILL_ROWS: SkillBadge[][] = [
  [
    { name: 'Flutter', iconKey: 'flutter' },
    { name: 'Dart', iconKey: 'dart' },
    { name: 'Provider', iconKey: 'provider' },
    { name: 'Clean Architecture', iconKey: 'arch' },
    { name: 'ValueNotifier', iconKey: 'state' },
    { name: 'Firebase Auth', iconKey: 'firebase' },
    { name: 'Cloud Firestore', iconKey: 'firebase' },
  ],
  [
    { name: 'REST APIs', iconKey: 'api' },
    { name: 'SQLite (sqflite)', iconKey: 'sqlite' },
    { name: 'Hive', iconKey: 'hive' },
    { name: 'Shared Preferences', iconKey: 'storage' },
    { name: 'Google Sign-In', iconKey: 'google' },
    { name: 'Python (Basic)', iconKey: 'python' },
    { name: 'Flask', iconKey: 'flask' },
  ],
  [
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'Leaflet.js', iconKey: 'map' },
    { name: 'OSRM Routing', iconKey: 'map' },
    { name: 'Git', iconKey: 'git' },
    { name: 'GitHub', iconKey: 'github' },
    { name: 'Android Studio', iconKey: 'android' },
    { name: 'VS Code', iconKey: 'vscode' },
    { name: 'Postman', iconKey: 'postman' },
  ],
];

export const EDUCATION_INFO = {
  institution: 'Bangladesh University of Business and Technology (BUBT)',
  degree: 'B.Sc. in Computer Science & Engineering (CSE)',
  period: '2022 – 2026',
  location: 'Dhaka, Bangladesh',
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Hindi', level: 'Conversational' },
  ],
};

export const FEATURED_BUILDS = [
  {
    title: "Udu's Chat — Real-Time Flutter Messaging App",
    subtitle: 'Personal Project · Flutter, Firebase Auth, Cloud Firestore',
    period: 'v1.0.6 APK Released',
    bullets: [
      'Implemented Google Sign-In and Gmail authentication backed by real-time Cloud Firestore streams.',
      'Built unique User ID discovery, friend requests, friends-only group chats, swipe-to-reply, edit/delete actions, emoji picker, and live delivery/seen indicators.',
    ],
  },
  {
    title: 'SmartVote — Enterprise & Campus Voting Platform',
    subtitle: 'Personal Project · Flutter, Provider, Cloud Firestore, SHA-256',
    period: 'v2.0.2 APK Released',
    bullets: [
      'Engineered Play-Store-ready election rooms with 6-character join codes and single/bulk voter ID allowlists.',
      'Enforced duplicate-vote protection with dual Firestore transaction locks alongside SHA-256 verification receipts and a 50-language guide.',
    ],
  },
  {
    title: 'Bangladesh Map — GIS Mapping & Routing Tool',
    subtitle: 'Personal Project · JavaScript, Leaflet.js, OSRM, Python',
    period: 'Live on GitHub Pages',
    bullets: [
      'Mapped all 64 districts and 460+ thanas with inverse international boundary masking, road layers, and fast location search.',
      'Integrated OSRM turn-by-turn road distance and travel-time estimation directly in the browser.',
    ],
  },
  {
    title: 'CraftyBay E-Commerce & Personal Expense Tracker',
    subtitle: 'Personal Flutter Apps · Clean Architecture, REST API, SQLite (sqflite)',
    period: 'GitHub Repositories',
    bullets: [
      'Built a centralized NetworkCaller service, 4-digit OTP email verification, wishlist, and reactive cart management in CraftyBay.',
      'Designed an offline-first finance tracker backed by a singleton SQLite (sqflite) helper with income, expense, and balance summaries.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'udus-chat',
    number: '01',
    title: "Udu's Chat",
    category: 'flutter',
    shortCategory: 'Applications',
    kindLabel: 'Flutter · Firebase · v1.0.6',
    description:
      'Real-time cross-platform messaging app powered by Firebase Auth (Google Sign-In & Gmail) and Cloud Firestore with User ID search, friend requests, and friends-only group chats.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    githubUrl: 'https://github.com/udayan0079/Udu-s-Chat',
    releaseUrl: 'https://github.com/udayan0079/Udu-s-Chat/raw/main/udus-chat.apk',
    releaseLabel: 'APK v1.0.6',
    cover: '/projects/uduchat/thumbnail.jpg',
    screenshots: [
      { src: '/projects/uduchat/cover.jpg', label: 'App UI Showcase (3 Screens)' },
      { src: '/projects/uduchat/01_chats.png', label: 'Chats Home' },
      { src: '/projects/uduchat/02_search.png', label: 'User Search' },
      { src: '/projects/uduchat/03_friends.png', label: 'Friends & Requests' },
      { src: '/projects/uduchat/04_group.png', label: 'Create Group' },
    ],
  },
  {
    id: 'smartvote',
    number: '02',
    title: 'SmartVote',
    category: 'flutter',
    shortCategory: 'Applications',
    kindLabel: 'Flutter · Firestore · v2.0.2',
    description:
      'Play-Store-ready election platform using Google Sign-In, verified Employee/Student IDs, 6-character election codes, bulk voter allowlists, and dual Firestore transaction locks.',
    stack: ['Flutter', 'Dart', 'Provider', 'Firestore', 'SHA-256'],
    githubUrl: 'https://github.com/udayan0079/online-voting-app',
    releaseUrl: 'https://github.com/udayan0079/online-voting-app/blob/main/apk/README.md',
    releaseLabel: 'APK v2.0.2',
    cover: '/projects/smartvote/cover.jpg',
    screenshots: [
      { src: '/projects/smartvote/04_live_voting.jpg', label: 'Live Voting' },
      { src: '/projects/smartvote/01_signin.jpg', label: 'Sign In' },
      { src: '/projects/smartvote/02_join_code.jpg', label: 'Join by Code' },
      { src: '/projects/smartvote/03_create_allowlist.jpg', label: 'Create & Allowlist' },
      { src: '/projects/smartvote/05_voted.jpg', label: 'Voted Status' },
    ],
  },
  {
    id: 'bangladesh-map',
    number: '03',
    title: 'Bangladesh Map',
    category: 'web',
    shortCategory: 'Web development',
    kindLabel: 'JavaScript · GIS · Leaflet.js',
    description:
      'Interactive GIS web map covering all 64 districts and 460+ thanas across Bangladesh with inverse border masking, instant search, and OSRM road distance & travel-time routing.',
    stack: ['JavaScript', 'Leaflet.js', 'OSRM Routing', 'Python'],
    githubUrl: 'https://github.com/udayan0079/Bangladesh-Map',
    liveUrl: 'https://udayan0079.github.io/Bangladesh-Map/',
    cover: '/projects/bdmap/cover.jpg',
  },
  {
    id: 'craftybay',
    number: '04',
    title: 'CraftyBay E-Commerce',
    category: 'flutter',
    shortCategory: 'Applications',
    kindLabel: 'Flutter · REST API',
    description:
      'Modular Flutter e-commerce app structured into app, data, and presentation layers with a custom NetworkCaller service, 4-digit OTP verification, wishlist, reviews, and cart.',
    stack: ['Flutter', 'Dart', 'REST APIs', 'ValueNotifier'],
    githubUrl: 'https://github.com/udayan0079/E_commerce_app_By_Flutter',
    cover: '/projects/craftybay/cover.jpg',
  },
  {
    id: 'expense-tracker',
    number: '05',
    title: 'Personal Expense Tracker',
    category: 'flutter',
    shortCategory: 'Applications',
    kindLabel: 'Flutter · SQLite',
    description:
      'Offline-first daily finance app built on a singleton SQLite (sqflite) database with dynamic income, expense, and balance summaries plus full CRUD transaction management.',
    stack: ['Flutter', 'Dart', 'SQLite (sqflite)', 'Intl'],
    githubUrl: 'https://github.com/udayan0079/expense-tracker',
    cover: '/projects/expense/cover.jpg',
  },
  {
    id: 'weatherlog',
    number: '06',
    title: 'WeatherLog',
    category: 'web',
    shortCategory: 'Web development',
    kindLabel: 'Python · Flask',
    description:
      'Live global weather lookup web app powered by Flask and Open-Meteo Geocoding & Forecast APIs, displaying real-time station metrics and weather status views.',
    stack: ['Python', 'Flask', 'JavaScript', 'Open-Meteo'],
    githubUrl: 'https://github.com/udayan0079/weather-log',
    liveUrl: 'https://weather-log-lusa.onrender.com',
    cover: '/projects/weatherlog/cover.jpg',
  },
];
