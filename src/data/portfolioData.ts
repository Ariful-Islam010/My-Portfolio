export type Lang = 'en' | 'bn';

export interface ProjectItem {
  id: string;
  num: string;
  category: 'Mobile + Backend' | 'Web · Full-Stack' | 'Desktop · Game';
  categoryBn: string;
  year: string;
  title: string;
  subtitle: string;
  subtitleBn: string;
  description: string;
  descriptionBn: string;
  highlights: string[];
  highlightsBn: string[];
  tech: string[];
  githubUrl: string;
  accent: 'orange' | 'teal';
}

export interface SkillCategory {
  num: string;
  title: string;
  titleBn: string;
  icon: 'smartphone' | 'server' | 'database' | 'code' | 'wrench' | 'cpu';
  items: string[];
}

export interface AchievementItem {
  id: string;
  year: string;
  badge: string;
  badgeBn: string;
  title: string;
  titleBn: string;
  org: string;
  orgBn: string;
  variant: 'gold' | 'silver' | 'teal';
}

export const PROFILE = {
  monogram: 'AI',
  shortName: 'Ariful',
  fullName: 'Md Ariful Islam',
  fullNameBn: 'মোঃ আরিফুল ইসলাম',
  location: 'Brahmanbaria, Chittagong, Bangladesh',
  locationShort: 'Brahmanbaria, Bangladesh',
  locationBn: 'ব্রাহ্মণবাড়িয়া, বাংলাদেশ',
  universityLocation: 'Noakhali, Bangladesh',
  availability: 'Available for work',
  availabilityBn: 'কাজের জন্য প্রস্তুত',
  photoUrl: '/Arif.jpeg',
  cvUrl: '/Ariful_Islam_CV.pdf',
  phone: '+880 1647-081850',
  phoneHref: 'tel:+8801647081850',
  email: 'ariful2518@student.nstu.edu.bd',
  githubHandle: '@Ariful-Islam010',
  githubUrl: 'https://github.com/Ariful-Islam010',
  linkedinHandle: 'md-ariful-islam',
  linkedinUrl: 'https://www.linkedin.com/in/md-ariful-islam-05a440203/',
  codeforcesHandle: 'arif010',
  codeforcesUrl: 'https://codeforces.com/profile/arif010',
  codeforcesSolved: '200+',
  leetcodeHandle: 'arif010',
  leetcodeUrl: 'https://leetcode.com/u/arif010/',
  leetcodeSolved: '100+',
  cgpa: 3.7,
  cgpaDisplay: '3.70',
  degree: 'B.Sc. (Engg.) in Software Engineering',
  degreeBn: 'বি.এসসি. (ইঞ্জি.) ইন সফটওয়্যার ইঞ্জিনিয়ারিং',
  institution: 'Institute of Information Technology (IIT), NSTU',
  institutionFull: 'Noakhali Science and Technology University (NSTU)',
  institutionBn: 'নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (NSTU)',
  period: '2022 – Present',
  summary:
    'Software Engineering student at NSTU with hands-on experience in Flutter, Dart, Node.js, Supabase, Firebase, and PostgreSQL. Focused on building practical mobile and full-stack applications with clean architecture.',
  summaryBn:
    'নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের (NSTU) সফটওয়্যার ইঞ্জিনিয়ারিংয়ের শিক্ষার্থী। Flutter, Dart, Node.js, Supabase, Firebase এবং PostgreSQL নিয়ে ক্লিন আর্কিটেকচারে প্র্যাকটিক্যাল মোবাইল ও ফুল-স্ট্যাক অ্যাপ তৈরি করছি।',
  roles: [
    'Flutter App Developer',
    'Full-Stack Engineer',
    'Node.js & Supabase Builder',
    'Competitive Programmer',
  ],
  rolesBn: [
    'ফ্লাটার অ্যাপ ডেভেলপার',
    'ফুল-স্ট্যাক ইঞ্জিনিয়ার',
    'ব্যাকএন্ড ও ডাটাবেজ বিল্ডার',
    'কম্পিটিটিভ প্রোগ্রামার',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    num: '01',
    title: 'Mobile Development',
    titleBn: 'মোবাইল ডেভেলপমেন্ট',
    icon: 'smartphone',
    items: ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'UI/UX'],
  },
  {
    num: '02',
    title: 'Backend & Cloud',
    titleBn: 'ব্যাকএন্ড ও ক্লাউড',
    icon: 'server',
    items: ['Node.js (Express)', 'NestJS', 'Supabase', 'Firebase'],
  },
  {
    num: '03',
    title: 'Databases',
    titleBn: 'ডাটাবেজ',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'Hive'],
  },
  {
    num: '04',
    title: 'Programming Languages',
    titleBn: 'প্রোগ্রামিং ল্যাঙ্গুয়েজ',
    icon: 'code',
    items: ['Dart', 'Java', 'C', 'C++', 'Python', 'JavaScript', 'PHP'],
  },
  {
    num: '05',
    title: 'Developer Tools',
    titleBn: 'ডেভেলপার টুলস',
    icon: 'wrench',
    items: ['VS Code', 'Android Studio', 'Git', 'GitHub', 'CLI'],
  },
  {
    num: '06',
    title: 'Architecture & Concepts',
    titleBn: 'আর্কিটেকচার ও কনসেপ্ট',
    icon: 'cpu',
    items: [
      'OOP',
      'Data Structures & Algorithms',
      'REST API',
      'JWT Authentication',
      'Role-Based Access',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quitmate',
    num: '01',
    category: 'Mobile + Backend',
    categoryBn: 'মোবাইল + ব্যাকএন্ড',
    year: '2026',
    title: 'QuitMate',
    subtitle: 'Habit Cessation & Tobacco Awareness App',
    subtitleBn: 'অভ্যাস পরিবর্তন ও তামাক সচেতনতা অ্যাপ',
    description:
      'Personalized habit-tracking mobile app featuring craving logs, SOS support, streak counters, savings calculator, and JWT-secured Express + PostgreSQL REST APIs.',
    descriptionBn:
      'ব্যক্তিগত কুইট প্ল্যান, ক্রেভিং লগ, SOS সাপোর্ট, স্ট্রিক কাউন্টার, সেভিংস ক্যালকুলেটর এবং JWT সুরক্ষিত Express + PostgreSQL REST API সহ হ্যাবিট-ট্র্যাকিং মোবাইল অ্যাপ।',
    highlights: [
      'Developed a habit-tracking mobile app with personalized quit plans, craving logs, and an SOS support feature.',
      'Built REST APIs using Express.js and PostgreSQL with JWT authentication.',
      'Added streak counters, a savings calculator, milestone badges, and scheduled local notifications.',
    ],
    highlightsBn: [
      'পার্সোনালাইজড কুইট প্ল্যান, ক্রেভিং লগ এবং SOS সাপোর্ট ফিচারসহ হ্যাবিট-ট্র্যাকিং মোবাইল অ্যাপ তৈরি।',
      'JWT অথেনটিকেশন সহ Express.js এবং PostgreSQL ব্যবহার করে REST API নির্মাণ।',
      'স্ট্রিক কাউন্টার, সেভিংস ক্যালকুলেটর, মাইলস্টোন ব্যাজ এবং শিডিউলড লোকাল নোটিফিকেশন যুক্ত করা হয়েছে।',
    ],
    tech: ['Flutter (Dart)', 'Riverpod', 'Node.js (Express)', 'PostgreSQL', 'REST APIs', 'JWT'],
    githubUrl: 'https://github.com/Ariful-Islam010/tamak',
    accent: 'orange',
  },
  {
    id: 'bazario',
    num: '02',
    category: 'Mobile + Backend',
    categoryBn: 'মোবাইল + ব্যাকএন্ড',
    year: '2026',
    title: 'Bazario',
    subtitle: 'Multi-Vendor E-Commerce & Marketplace App',
    subtitleBn: 'মাল্টি-ভেন্ডর ই-কমার্স ও মার্কেটপ্লেস অ্যাপ',
    description:
      'Multi-vendor marketplace mobile app and admin dashboard powered by Flutter, Riverpod, and Supabase with real-time order updates and Row-Level Security (RLS).',
    descriptionBn:
      'Flutter, Riverpod এবং Supabase দিয়ে তৈরি মাল্টি-ভেন্ডর মার্কেটপ্লেস অ্যাপ ও অ্যাডমিন ড্যাশবোর্ড — রিয়েল-টাইম অর্ডার আপডেট ও Row-Level Security (RLS) সহ।',
    highlights: [
      'Developed a multi-vendor marketplace app and admin dashboard using Flutter and Riverpod.',
      'Integrated Supabase for user authentication, media storage, real-time order updates, and Row-Level Security (RLS).',
      'Implemented product search, category filtering, cart management, and checkout with order tracking.',
    ],
    highlightsBn: [
      'Flutter এবং Riverpod ব্যবহার করে মাল্টি-ভেন্ডর মার্কেটপ্লেস অ্যাপ এবং অ্যাডমিন ড্যাশবোর্ড তৈরি।',
      'ইউজার অথেনটিকেশন, মিডিয়া স্টোরেজ, রিয়েল-টাইম অর্ডার আপডেট এবং RLS-এর জন্য Supabase ইন্টিগ্রেশন।',
      'প্রোডাক্ট সার্চ, ক্যাটাগরি ফিল্টারিং, কার্ট ম্যানেজমেন্ট এবং অর্ডার ট্র্যাকিংসহ চেকআউট সিস্টেম।',
    ],
    tech: ['Flutter (Dart)', 'Riverpod', 'Supabase', 'PostgreSQL', 'REST APIs', 'RLS'],
    githubUrl: 'https://github.com/Ariful-Islam010/Bazario',
    accent: 'teal',
  },
  {
    id: 'student-management',
    num: '03',
    category: 'Web · Full-Stack',
    categoryBn: 'ওয়েব · ফুল-স্ট্যাক',
    year: '2025',
    title: 'Student Management System',
    subtitle: 'Web-Based Academic Record CRUD Platform',
    subtitleBn: 'ওয়েব-ভিত্তিক স্টুডেন্ট রেকর্ড CRUD সিস্টেম',
    description:
      'Web-based student record management system supporting complete Create, Read, Update, and Delete workflows backed by a structured MySQL relational schema.',
    descriptionBn:
      'সম্পূর্ণ Create, Read, Update এবং Delete অপারেশনসহ ওয়েব-ভিত্তিক স্টুডেন্ট রেকর্ড ম্যানেজমেন্ট সিস্টেম এবং স্ট্রাকচার্ড MySQL ডাটাবেজ স্কিমা।',
    highlights: [
      'Built a web-based student record management system supporting Create, Read, Update, and Delete operations.',
      'Designed the MySQL database schema and SQL setup script for storing and querying student data.',
    ],
    highlightsBn: [
      'Create, Read, Update এবং Delete অপারেশন সাপোর্টসহ ওয়েব-ভিত্তিক স্টুডেন্ট রেকর্ড ম্যানেজমেন্ট সিস্টেম তৈরি।',
      'স্টুডেন্ট ডেটা সংরক্ষণ ও কুয়েরির জন্য MySQL ডাটাবেজ স্কিমা এবং SQL সেটআপ স্ক্রিপ্ট ডিজাইন।',
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'SQL'],
    githubUrl: 'https://github.com/Ariful-Islam010/CRUD-Operation',
    accent: 'orange',
  },
  {
    id: 'sky-survivor',
    num: '04',
    category: 'Desktop · Game',
    categoryBn: 'ডেস্কটপ · গেম',
    year: '2024',
    title: 'Sky Survivor',
    subtitle: '2D Java Survival Arcade Game',
    subtitleBn: '২ডি জাভা সারভাইভাল আর্কেড গেম',
    description:
      'Interactive 2D desktop survival arcade game built with Java Swing & AWT featuring progressive difficulty, invincibility power-ups, score tracking, and custom audio.',
    descriptionBn:
      'Java Swing ও AWT দিয়ে তৈরি ২ডি সারভাইভাল আর্কেড গেম — বাড়তি ডিফিকাল্টি, ইনভিন্সিবিলিটি পাওয়ার-আপ, স্কোর ট্র্যাকিং এবং কাস্টম সাউন্ড ইফেক্টসহ।',
    highlights: [
      'Developed a 2D survival arcade game with falling obstacles, increasing difficulty, and custom sound effects.',
      'Implemented score tracking, invincibility power-ups, and an interactive menu with game instructions.',
    ],
    highlightsBn: [
      'ফলিং অবস্ট্যাকল, ক্রমবর্ধমান ডিফিকাল্টি এবং কাস্টম সাউন্ড ইফেক্টসহ ২ডি সারভাইভাল আর্কেড গেম তৈরি।',
      'স্কোর ট্র্যাকিং, ইনভিন্সিবিলিটি পাওয়ার-আপ এবং গেম ইনস্ট্রাকশনসহ ইন্টারঅ্যাক্টিভ মেনু বাস্তবায়ন।',
    ],
    tech: ['Java', 'Java Swing', 'AWT', 'Event-Driven OOP'],
    githubUrl: 'https://github.com/Ariful-Islam010/SKY-SURVIVOR',
    accent: 'teal',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'iupc-2025',
    year: '2025',
    badge: '3RD · 2ND RUNNER-UP',
    badgeBn: '৩য় · ২য় রানার-আপ',
    title: '2nd Runner-up, Programming Contest',
    titleBn: '২য় রানার-আপ, প্রোগ্রামিং কনটেস্ট',
    org: 'NSTU Intra University Programming Contest',
    orgBn: 'NSTU ইন্ট্রা ইউনিভার্সিটি প্রোগ্রামিং কনটেস্ট',
    variant: 'gold',
  },
  {
    id: 'srs-2024',
    year: '2024',
    badge: '2ND · RUNNER-UP',
    badgeBn: '২য় স্থান',
    title: '2nd Place, SRS Poster Presentation',
    titleBn: '২য় স্থান, SRS পোস্টার প্রেজেন্টেশন',
    org: 'IT Club, Noakhali Science & Technology University',
    orgBn: 'আইটি ক্লাব, NSTU',
    variant: 'silver',
  },
  {
    id: 'eee-day-2024',
    year: '2024',
    badge: '5TH PLACE · FINALIST',
    badgeBn: '৫ম স্থান',
    title: '5th Place, Inter University Programming Contest',
    titleBn: '৫ম স্থান, ইন্টার ইউনিভার্সিটি প্রোগ্রামিং কনটেস্ট',
    org: 'NSTU EEE Day Inter University Contest',
    orgBn: 'NSTU EEE ডে ইন্টার ইউনিভার্সিটি কনটেস্ট',
    variant: 'teal',
  },
];

export const COURSEWORK = [
  'Data Structures',
  'Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Software Architecture',
  'REST API Design',
  'Web Technologies',
  'Operating Systems',
  'Computer Networks',
  'Software Requirements Engg.',
];

export const REFERENCES = [
  {
    name: 'Md. Iftekhar Alam Efat',
    role: 'Assistant Professor',
    roleBn: 'সহকারী অধ্যাপক',
    dept: 'Institute of Information Technology, NSTU',
    email: 'iftekhar.iit@nstu.edu.bd',
  },
  {
    name: 'Nazmun Nahar',
    role: 'Assistant Professor',
    roleBn: 'সহকারী অধ্যাপক',
    dept: 'Institute of Information Technology, NSTU',
    email: 'nazmun@nstu.edu.bd',
  },
];
