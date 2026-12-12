export const profile = {
  name: 'Sahil Awari',
  role: 'Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  email: 'sahilawari2@gmail.com',
  phone: '+91 9545048269',
  phoneHref: 'tel:+919545048269',
  github: 'https://github.com/awarisahil',
  linkedin: 'https://www.linkedin.com/in/sahil-awari-b42214254/',
  availability: 'open to full-stack roles & freelance work',
  aboutLead:
    'Full-stack developer with 1 year 10 months of professional experience, shipping web applications across defence training, agri-tech and healthcare.',
  aboutBody: [
    'I work across the whole stack — RESTful API design, WebSocket-based real-time systems, JWT authentication, Redis caching and SQL/NoSQL data modelling. From a containerised shooting range for the Indian Army to a live auction engine built for high-concurrency bids, I turn complex requirements into fast, secure, usable software.',
    'Currently a Software Developer at Botplus LLP, Pune, building with Java, Spring Boot, React.js and Node.js.',
  ],
};

export const navLinks = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
];

export const marqueeItems = [
  'Java', 'Spring Boot', 'React', 'Node.js', 'TypeScript', 'PostgreSQL',
  'MongoDB', 'Redis', 'WebSockets', 'MySQL', 'Express', 'Prisma',
];

export const stats = [
  { value: 1.9, decimals: 1, suffix: '+', label: 'Years of experience' },
  { value: 7, decimals: 0, suffix: '+', label: 'Projects delivered' },
  { value: 3, decimals: 0, suffix: '', label: 'Industry domains' },
  { value: 10000, decimals: 0, suffix: '+', label: 'Records engineered' },
];

export const experience = {
  role: 'Software Developer',
  company: 'Botplus LLP',
  place: 'Pune, Maharashtra',
  period: 'Mar 2025 — Present',
  duration: '1 yr 10 mos · full-time',
  note: 'Full-time product engineering across defence, agri-tech and healthcare — owning features end to end, from schema to UI.',
  projects: [
    {
      num: '01',
      tag: 'Defence',
      title: 'Shooting Range Training System',
      sub: 'Indian Army — Containerised Mobile Shooting Range (10 m, 2-Lane)',
      points: [
        'Developed full-stack software for an Indian Army training system using React.js and Spring Boot, supporting recruit training operations.',
        'Built a real-time operator dashboard for virtual target control, lane management, shot visualisation and After-Action Review (AAR).',
        'Implemented AAR with shot-by-shot playback, performance analysis and score reporting.',
        'Developed trainee management for 10,000+ records, including session history, weapon assignments and modules such as CQB, Moving Targetry and Known-Distance Range.',
        'Designed RESTful APIs to integrate software controls with hardware target systems, enabling centralised command and control with wireless tablet PC support.',
      ],
    },
    {
      num: '02',
      tag: 'Agri-Tech',
      title: 'RADA Robotics Website',
      sub: 'Agricultural drone company — spraying drones, services, pilot training & farm education',
      link: 'https://radarobotics.com/',
      points: [
        'Developed the company website for RADA Robotics Pvt Ltd, presenting agricultural spraying drones, drone services, certified pilot training and farm education to farmers across India.',
        'Built a responsive, SEO-friendly layout with optimised WebP imagery and Open Graph/Twitter metadata for faster loading and rich link sharing.',
        'Created a DGCA knowledge hub section to educate farmers and aspiring drone pilots, and deployed the site to a live production domain.',
      ],
    },
    {
      num: '03',
      tag: 'Healthcare',
      title: 'Blood Bank Management System',
      sub: 'Donor registration, blood inventory & request processing',
      points: [
        'Developed a full-stack system for donor registration, blood inventory management and blood request processing.',
        'Designed REST APIs for donor management, blood group-wise inventory tracking and request handling.',
        'Implemented secure authentication and role-based access control to manage application permissions.',
        'Built responsive React.js interfaces for donor search and blood availability tracking, and deployed the app to a live hosting environment for public access.',
      ],
    },
  ],
};

export const projects = [
  {
    name: 'TransitionGap',
    language: 'WordPress',
    tech: ['WordPress', 'Elementor', 'Google Site Kit'],
    description:
      'Industry insights platform covering 10 sectors (Technology, Auto, Energy, Finance, Health, Real Estate, Farming and more) with category navigation, search and user login. Authored problem-statement and solution write-ups on legal-tech, compliance and smart parking.',
    github: null,
    live: 'https://transitiongap.com/',
  },
  {
    name: 'Live Auction Platform',
    language: 'Java',
    tech: ['Java', 'Spring Boot', 'React', 'WebSockets', 'Redis'],
    description:
      'Real-time auction platform with live bid updates, countdown timers and notifications. Redis caching and idempotency controls prevent duplicate bids, with transaction integrity checks for consistent auction records.',
    github: null,
    live: null,
  },
  {
    name: 'walkAndTalkEvent',
    language: 'TypeScript',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    description:
      'Event management and ticket booking platform — admin and customer workflows, ticket requests with approval and rejection, payment records with automatic ticket generation, JWT auth with role-based authorisation and Zod validation.',
    github: 'https://github.com/awarisahil/walkAndTalkEvent',
    live: 'https://walkandtalk.duckdns.org/',
  },
  {
    name: 'Smart Parking Management System',
    language: 'Java',
    tech: ['Java', 'Spring Boot', 'React', 'REST APIs', 'JWT', 'SQL'],
    description:
      'Parking application with real-time slot availability, automated slot allocation and reservation management. REST APIs for reservations, slot status and usage reporting, secured with JWT and role-based access for admins, attendants and users.',
    github: null,
    live: null,
  },
  {
    name: 'proposal-making-system',
    language: 'TypeScript',
    tech: ['TypeScript'],
    description:
      'Tool for creating, managing and tracking proposals — turning ad-hoc documents into a structured, repeatable workflow.',
    github: 'https://github.com/awarisahil/proposal-making-system',
    live: null,
  },
  {
    name: 'ecommerce',
    language: 'JavaScript',
    tech: ['JavaScript', 'React'],
    description: 'E-commerce storefront — product catalog, cart and checkout flows. Deployed on Vercel.',
    github: 'https://github.com/awarisahil/ecommerce',
    live: 'https://ecommerce-gules-alpha-48.vercel.app',
  },
  {
    name: 'OnlineBookStore',
    language: 'Java',
    tech: ['Java'],
    description: 'Online bookstore application — browse and search the catalog, manage cart and orders.',
    github: 'https://github.com/awarisahil/OnlineBookStore',
    live: null,
  },
];

export const skills = [
  { title: 'Languages', items: ['Java', 'JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'C++'] },
  { title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3'] },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'Hibernate ORM', 'Prisma ORM', 'WebSockets', 'RESTful APIs', 'Zod'],
  },
  { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Tools & Practices', items: ['Git', 'Postman', 'JWT', 'WordPress', 'MVC Architecture', 'Agile'] },
];

export const education = [
  {
    years: '2023 — 2025',
    degree: 'M.Sc. Computer Science',
    institute: 'Modern College, Shivajinagar, Pune',
    score: 'CGPA 7.78 / 10 — 77.8%',
  },
  {
    years: '2020 — 2023',
    degree: 'B.Sc. Computer Science',
    institute: 'Nowrosjee Wadia College, Pune',
    score: 'CGPA 7.59 / 10 — 75.9%',
  },
];
