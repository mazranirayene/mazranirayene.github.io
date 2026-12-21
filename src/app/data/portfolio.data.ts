export interface SkillItem {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'database' | 'other';
  badge: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface ProjectScreenshot {
  label: string;
  role: string;
  src: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  coverImage: string;
  techStack: string[];
  highlights: string[];
  screenshots: ProjectScreenshot[];
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  location: string;
  type: 'experience' | 'education' | 'leadership';
  description: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  phone: string;
  email?: string;
}

export const PROFILE = {
  firstName: 'Rayene',
  lastName: 'Mazrani',
  fullName: 'Rayene Mazrani',
  initials: 'RM',
  role: 'Full-Stack Web Developer',
  tagline: 'I build scalable web experiences & AI-powered solutions.',
  availability: 'Open to Internships & Freelance',
  bio: `Motivated and detail-oriented Multimedia & Web Development student, twice consecutively top of my class (Valedictorian) at ISET Mahdia. Backed by two successful industry internships, I specialize in the MEAN stack (MongoDB, Express.js, Angular, Node.js) and am passionate about integrating Artificial Intelligence into modern, high-performing web applications.`,
  location: 'Ajim, Djerba, Médenine, Tunisia',
  email: 'mazranirayene@gmail.com',
  phone: '+216 93 083 243',
  cvUrl: 'assets/Rayene_Mazrani_CV.pdf',
  heroImage: 'assets/rayene-hero.jpg',
  links: {
    linkedin: 'https://www.linkedin.com/in/rayene-mazrani',
    instagram: 'https://www.instagram.com/rayene_mzr/',
    facebook: 'https://www.facebook.com/rayene.mazrani',
  },
  stats: [
    { value: '2x', label: 'Class Valedictorian' },
    { value: '4+', label: 'Full-Stack Projects' },
    { value: '2', label: 'Industry Internships' },
    { value: '6+', label: 'Years Scout Leadership' },
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Fluent' },
    { name: 'English', level: 'Professional' },
  ],
  softSkills: [
    'Team Collaboration',
    'Problem-Solving',
    'Adaptability',
    'Leadership',
  ],
};

export const HARD_SKILLS: SkillItem[] = [
  { name: 'Angular', level: 92, category: 'frontend', badge: 'NG' },
  { name: 'Node.js', level: 88, category: 'backend', badge: 'JS' },
  { name: 'Express.js', level: 88, category: 'backend', badge: 'EX' },
  { name: 'MongoDB', level: 86, category: 'database', badge: 'DB' },
  { name: 'SQL', level: 82, category: 'database', badge: 'SQL' },
  { name: 'TypeScript & JS', level: 90, category: 'frontend', badge: 'TS' },
  { name: 'HTML5 & CSS3', level: 95, category: 'frontend', badge: 'UI' },
  { name: 'AI Integration', level: 80, category: 'other', badge: 'AI' },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: 'code',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end MEAN stack applications with clean architecture, responsive Angular interfaces, and robust RESTful APIs.',
    featured: true,
  },
  {
    icon: 'server',
    title: 'Backend & Database Design',
    description:
      'Scalable Node.js & Express.js servers paired with structured SQL or flexible MongoDB NoSQL data models.',
  },
  {
    icon: 'sparkles',
    title: 'AI-Powered Features',
    description:
      'Integrating intelligent chatbots, automated financial advisors, and smart recommendations into modern web apps.',
  },
  {
    icon: 'layout',
    title: 'UI/UX & Role-Based Dashboards',
    description:
      'Intuitive multi-role dashboards (Admin, User, Technician, Driver) focused on clarity, speed, and user experience.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tunisia-campus-clash',
    number: '01',
    title: 'Tunisia Campus Clash',
    category: 'Campus Competitions & AI Chatbot',
    shortDesc:
      'Inter-university competition platform enabling students to discover, create, and join campus challenges with an integrated AI chatbot assistant.',
    fullDesc:
      'Tunisia Campus Clash brings university competitions together in one dynamic hub. Students can browse active challenges, track their participations, launch new competitions, and get instant help from a built-in AI Chatbot Assistant, while administrators manage campuses, competitions, and users.',
    coverImage: 'assets/projects/tunisia-campus-clash/dashbard page.jpg',
    techStack: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'AI Chatbot'],
    highlights: [
      'Built-in AI Chatbot Assistant for instant student guidance',
      'Competition creation, participation tracking & campus management',
      'Dedicated Student & Admin dashboards with detailed views',
    ],
    screenshots: [
      { label: 'Main Dashboard', role: 'Overview', src: 'assets/projects/tunisia-campus-clash/dashbard page.jpg' },
      { label: 'AI Chatbot Assistant', role: 'AI Feature', src: 'assets/projects/tunisia-campus-clash/chat bot assistant.PNG' },
      { label: 'User Dashboard', role: 'Student', src: 'assets/projects/tunisia-campus-clash/user pages/dashboard user.jpg' },
      { label: 'Competition Details', role: 'Student', src: 'assets/projects/tunisia-campus-clash/user pages/competition detail user.jpg' },
      { label: 'My Participations', role: 'Student', src: 'assets/projects/tunisia-campus-clash/user pages/My Participations user.jpg' },
      { label: 'Create Competition', role: 'Student', src: 'assets/projects/tunisia-campus-clash/user pages/new competition user.jpg' },
      { label: 'Manage Campuses', role: 'Admin', src: 'assets/projects/tunisia-campus-clash/admin pages/manage compus admin.jpg' },
      { label: 'Manage Users', role: 'Admin', src: 'assets/projects/tunisia-campus-clash/admin pages/manage users admin.jpg' },
      { label: 'Competition Admin View', role: 'Admin', src: 'assets/projects/tunisia-campus-clash/admin pages/competition detail admin.jpg' },
    ],
  },
  {
    id: 'smartfinance',
    number: '02',
    title: 'SmartFinance',
    category: 'AI-Powered FinTech App',
    shortDesc:
      'Personal finance & budget management platform featuring expense tracking, savings goals, visual reports, and an integrated AI financial advisor.',
    fullDesc:
      'SmartFinance empowers users to take control of their personal finances through interactive dashboards, transaction & category tracking, monthly budget limits, savings goals (épargne), downloadable financial reports, and an AI Advisor ("Conseil AI") that provides personalized spending insights.',
    coverImage: 'assets/projects/smartfinance/user pages/dasboard user.jpg',
    techStack: ['Angular', 'Node.js', 'MongoDB', 'AI Advisor', 'Data Viz'],
    highlights: [
      'AI Financial Advisor ("Conseil AI") for smart budget recommendations',
      'Transactions, categories, budgets, savings & visual reports',
      'Complete User & Admin management portal',
    ],
    screenshots: [
      { label: 'User Dashboard', role: 'User', src: 'assets/projects/smartfinance/user pages/dasboard user.jpg' },
      { label: 'AI Financial Advisor', role: 'AI Feature', src: 'assets/projects/smartfinance/user pages/conseille AI.jpg' },
      { label: 'Transactions', role: 'User', src: 'assets/projects/smartfinance/user pages/transaction user.jpg' },
      { label: 'Budget Management', role: 'User', src: 'assets/projects/smartfinance/user pages/budget user.jpg' },
      { label: 'Savings Goals', role: 'User', src: 'assets/projects/smartfinance/user pages/epague user.jpg' },
      { label: 'Financial Reports', role: 'User', src: 'assets/projects/smartfinance/user pages/rapport user.jpg' },
      { label: 'Categories', role: 'User', src: 'assets/projects/smartfinance/user pages/categorie user.jpg' },
      { label: 'Admin Panel', role: 'Admin', src: 'assets/projects/smartfinance/admin pages/administration page.jpg' },
      { label: 'Login Page', role: 'Auth', src: 'assets/projects/smartfinance/login page.jpg' },
    ],
  },
  {
    id: 'co-voyage',
    number: '03',
    title: 'Co-Voyage',
    category: 'Full-Stack Mobility Platform',
    shortDesc:
      'A multi-role carpooling & ride-sharing platform connecting passengers, drivers, and administrators with real-time messaging and KPI analytics.',
    fullDesc:
      'Co-Voyage is a complete carpooling web application designed around three dedicated portals: Passenger, Driver, and Admin. Passengers can search rides, book seats, rate drivers, and chat directly. Drivers can publish routes, manage trips, and maintain verified profiles, while administrators oversee KPIs, user accounts, reports, and document verification.',
    coverImage: 'assets/projects/co-voyage/landing page.jpg',
    techStack: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'Real-Time Chat'],
    highlights: [
      '3-role architecture: Passenger, Driver & Admin portals',
      'Integrated messaging, trip creation & seat reservation flow',
      'Admin KPI dashboard, incident reports & document verification',
    ],
    screenshots: [
      { label: 'Landing Page', role: 'Public', src: 'assets/projects/co-voyage/landing page.jpg' },
      { label: 'Passenger Dashboard', role: 'Passenger', src: 'assets/projects/co-voyage/passager pages/dashpoard Passager.jpg' },
      { label: 'Seat Reservations', role: 'Passenger', src: 'assets/projects/co-voyage/passager pages/reservation passager.jpg' },
      { label: 'Passenger Reviews', role: 'Passenger', src: 'assets/projects/co-voyage/passager pages/evaluation passager.jpg' },
      { label: 'Trip Creation', role: 'Driver', src: 'assets/projects/co-voyage/conducteur pages/creation trajet conducteur.jpg' },
      { label: 'My Trips', role: 'Driver', src: 'assets/projects/co-voyage/conducteur pages/mes trajet conducteur.jpg' },
      { label: 'Driver Profile', role: 'Driver', src: 'assets/projects/co-voyage/conducteur pages/conducteur profile 01.jpg' },
      { label: 'Messaging Center', role: 'Shared', src: 'assets/projects/co-voyage/messages page.jpg' },
      { label: 'Admin KPIs', role: 'Admin', src: 'assets/projects/co-voyage/admin pages/KPIs admin.jpg' },
      { label: 'User Management', role: 'Admin', src: 'assets/projects/co-voyage/admin pages/manager users admin.jpg' },
      { label: 'Document Verification', role: 'Admin', src: 'assets/projects/co-voyage/admin pages/verification document admin.jpg' },
      { label: 'Reports & Moderation', role: 'Admin', src: 'assets/projects/co-voyage/admin pages/signalement admin.jpg' },
    ],
  },
  {
    id: 'iset-reclamations',
    number: '04',
    title: 'ISET Djerba Claims Platform',
    category: 'MEAN Stack Internship Project',
    shortDesc:
      'Complete campus claims & maintenance ticketing platform built with the MEAN stack during my perfectionnement internship at ISET Djerba.',
    fullDesc:
      'Designed and developed during my internship at ISET Djerba, this full-stack MEAN application streamlines how campus issues and technical claims are submitted, assigned, and resolved. It features dedicated workflows for Students/Staff, Technicians, and Administrators with real-time status tracking and analytics.',
    coverImage: 'assets/projects/iset-reclamations/login page.jpg',
    techStack: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'REST API'],
    highlights: [
      'Built end-to-end during perfectionnement internship at ISET Djerba',
      'Dedicated User, Technician, and Admin role-based workflows',
      'Full claim lifecycle tracking from submission to resolution',
    ],
    screenshots: [
      { label: 'Login Page', role: 'Auth', src: 'assets/projects/iset-reclamations/login page.jpg' },
      { label: 'Admin Dashboard', role: 'Admin', src: 'assets/projects/iset-reclamations/admin pages/dashboard admin.jpg' },
      { label: 'Claim Details (Admin)', role: 'Admin', src: 'assets/projects/iset-reclamations/admin pages/reclamation detail admin.jpg' },
      { label: 'Manage Users', role: 'Admin', src: 'assets/projects/iset-reclamations/admin pages/manage user page admin.jpg' },
      { label: 'User Details', role: 'Admin', src: 'assets/projects/iset-reclamations/admin pages/user details admin.jpg' },
      { label: 'Technician Tasks', role: 'Technician', src: 'assets/projects/iset-reclamations/technicien pages/mes taches page technicien.jpg' },
      { label: 'Technician Claim View', role: 'Technician', src: 'assets/projects/iset-reclamations/technicien pages/reclamation detail page technicien.jpg' },
      { label: 'Create New Claim', role: 'User', src: 'assets/projects/iset-reclamations/user pages/creation reclamation.jpg' },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2024 – 2027',
    title: 'Bachelor’s Degree in Multimedia & Web Development',
    organization: 'ISET Mahdia (Institut Supérieur des Études Technologiques de Mahdia)',
    location: 'Mahdia, Tunisia',
    type: 'education',
    description:
      'Ranked 1st in class (Major de Promotion) twice consecutively. Focused on full-stack web engineering, multimedia systems, and AI integration.',
  },
  {
    period: '2024 – 2025',
    title: 'Full-Stack MEAN Developer Intern (Perfectionnement)',
    organization: 'ISET Djerba',
    location: 'Midoun, Djerba, Tunisia',
    type: 'experience',
    description:
      'Designed and built a complete Claims Management Platform using MongoDB, Express.js, Angular, and Node.js — owning backend architecture, NoSQL modeling, and dynamic UI.',
  },
  {
    period: '2024 – 2025',
    title: 'Telecommunications & IT Intern (Initiation)',
    organization: 'SOLUTION BE',
    location: 'Ajim, Djerba, Tunisia',
    type: 'experience',
    description:
      'Intensive telecommunications internship covering corporate operations, project management, network support, and system monitoring.',
  },
  {
    period: '2019 – Present',
    title: 'Certified Volunteer Leader',
    organization: 'Tunisian Scout Association',
    location: 'Ajim, Djerba, Tunisia',
    type: 'leadership',
    description:
      'Certified in group management and leadership. Actively mentoring youth, organizing community programs, and leading team operations.',
  },
  {
    period: '2023 – 2024',
    title: 'Baccalaureate in Experimental Sciences',
    organization: 'Lycée Ajim Djerba (LAD)',
    location: 'Ajim, Djerba, Tunisia',
    type: 'education',
    description:
      'Completed secondary education with a strong foundation in mathematics, sciences, and analytical problem-solving.',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Dhaou Brini',
    role: 'Director of ISET Djerba',
    phone: '+216 52 540 955',
    email: '1.dhaou.brini@gmail.com',
  },
  {
    name: 'Riadh Ben Amor',
    role: 'Supervisor at Solution BE',
    phone: '+216 27 883 374',
  },
  {
    name: 'Wissem Bouchouicha',
    role: 'General Directorate Member, Tunisian Scout Association',
    phone: '+216 58 521 137',
    email: 'bouchouicha.wissem@gmail.com',
  },
];
