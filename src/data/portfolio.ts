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
  featured: boolean;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  cover: string;
  screenshots?: ProjectScreenshot[];
}

export const PROFILE = {
  brand: 'Udayan',
  fullName: 'Md. Muhaiminur Rahman Udayan',
  shortName: 'Udayan',
  role: 'Junior Flutter Developer',
  headline: 'Building clean Flutter apps & practical web software.',
  heroBio:
    'Computer Science undergraduate at BUBT focused on cross-platform Flutter development, Firebase real-time systems, REST API integration, and reliable local persistence.',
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
  avatarUrl: '/avatar.jpg',
};

export const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export const STACK_GROUPS = [
  {
    label: 'Mobile & UI',
    items: ['Flutter', 'Dart', 'Provider', 'ValueNotifier'],
  },
  {
    label: 'Architecture',
    items: ['Clean Architecture', 'Modular Layered Structure'],
  },
  {
    label: 'Backend & Storage',
    items: ['Firebase Auth', 'Cloud Firestore', 'REST APIs', 'SQLite (sqflite)', 'Hive', 'Shared Preferences'],
  },
  {
    label: 'Web & Languages',
    items: ['Python (Basic)', 'JavaScript', 'Flask', 'Leaflet.js'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Postman'],
  },
];

export const EDUCATION_INFO = {
  degree: 'B.Sc. in Computer Science & Engineering (CSE)',
  institution: 'Bangladesh University of Business and Technology (BUBT)',
  location: 'Dhaka, Bangladesh',
  period: '2022 – 2026',
  languages: [
    { name: 'Bangla', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Hindi', level: 'Conversational' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'udus-chat',
    number: '01',
    title: "Udu's Chat",
    category: 'flutter',
    kindLabel: 'Flutter · Firebase · v1.0.6',
    featured: true,
    description:
      'Real-time cross-platform messaging app powered by Firebase Auth (Google Sign-In & Gmail) and Cloud Firestore. Supports unique User ID discovery, friend requests, friends-only group chats, swipe-to-reply, edit/delete actions, emoji picker, and live delivery/seen statuses.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Google Sign-In'],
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
    kindLabel: 'Flutter · Firestore · v2.0.2',
    featured: true,
    description:
      'Play-Store-ready election and live voting platform using Google Sign-In, verified Employee/Student IDs, 6-character election codes, and single/bulk voter allowlists. Dual Firestore transaction locks prevent duplicate votes alongside SHA-256 receipts and a 50-language guide.',
    stack: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Cloud Firestore', 'SHA-256'],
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
    kindLabel: 'JavaScript · GIS · Leaflet.js',
    featured: true,
    description:
      'Interactive GIS web map covering all 64 districts and 460+ thanas across Bangladesh with inverse international border masking, clean road layers, instant location search, and OSRM turn-by-turn road distance and travel-time calculation.',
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
    kindLabel: 'Flutter · REST API',
    featured: false,
    description:
      'Modular Flutter e-commerce app structured into app, data, and presentation layers with a custom NetworkCaller service, 4-digit OTP verification, wishlist, reviews, and reactive cart.',
    stack: ['Flutter', 'Dart', 'REST APIs', 'ValueNotifier'],
    githubUrl: 'https://github.com/udayan0079/E_commerce_app_By_Flutter',
    cover: '/projects/craftybay/cover.jpg',
  },
  {
    id: 'expense-tracker',
    number: '05',
    title: 'Personal Expense Tracker',
    category: 'flutter',
    kindLabel: 'Flutter · SQLite',
    featured: false,
    description:
      'Offline-first daily finance app built on a singleton SQLite (sqflite) database with dynamic income/expense/balance summaries, form validation, and full CRUD management.',
    stack: ['Flutter', 'Dart', 'SQLite (sqflite)', 'Intl'],
    githubUrl: 'https://github.com/udayan0079/expense-tracker',
    cover: '/projects/expense/cover.jpg',
  },
  {
    id: 'weatherlog',
    number: '06',
    title: 'WeatherLog',
    category: 'web',
    kindLabel: 'Python · Flask',
    featured: false,
    description:
      'Live global weather lookup app powered by Flask and Open-Meteo Geocoding & Forecast APIs, displaying real-time atmospheric station reports and animated weather icons.',
    stack: ['Python', 'Flask', 'JavaScript', 'Open-Meteo API'],
    githubUrl: 'https://github.com/udayan0079/weather-log',
    liveUrl: 'https://weather-log-lusa.onrender.com',
    cover: '/projects/weatherlog/cover.jpg',
  },
];
