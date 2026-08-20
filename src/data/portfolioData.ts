import { Project, Strength, Hobby, SkillCategory, Education } from '../types';

export const personalInfo = {
  name: 'Chirag K',
  role: '1st Year BCA Student & Aspiring Software Developer',
  college: 'Christ Academy Institute for Advanced Studies (CAIAS)',
  location: 'Bengaluru, Karnataka, India',
  phone: '8867370314',
  formattedPhone: '+91 8867370314',
  email: 'chiru6030@gmail.com',
  bio: "Hi! I am Chirag K, a 1st-year Bachelor of Computer Applications (BCA) student at CAIAS, Bengaluru. Driven by a deep curiosity for computing, software architecture, and web development, I spend my time mastering foundational programming, tackling algorithmic challenges, and architecting innovative software projects.",
  shortBio: 'Passionate 1st-year BCA student at CAIAS exploring web technologies, software development, and innovative digital solutions.',
  yearsOfStudy: '1st Year (2025 - Present)',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  status: 'Open to internships, collaborative projects, and hackathons',
};

export const educationInfo: Education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Christ Academy Institute for Advanced Studies (CAIAS)',
  shortName: 'CAIAS, Bengaluru',
  year: '2025 – 2028 (Currently in 1st Year)',
  location: 'Begur - Koppa Road, Bengaluru, Karnataka',
  status: 'Active Student (Year 1)',
  description:
    'Pursuing a comprehensive curriculum in Computer Applications covering foundational programming, data structures, computer system architecture, relational database management, and modern software engineering paradigms.',
  keySubjects: [
    'Programming in C & C++',
    'Computer Concepts & Office Automation',
    'Discrete Mathematics',
    'Web Technologies (HTML5, CSS3, JS)',
    'Data Structures & Algorithms (Intro)',
    'Database Management Systems (DBMS)',
  ],
  highlights: [
    'Active participant in CAIAS Computer Science department seminars and technical workshops',
    'Building hands-on software projects alongside first-year coursework',
    'Consistently collaborating with peers on code challenges and logic building',
  ],
};

export const projectsData: Project[] = [
  {
    id: 'campus-companion',
    title: 'CAIAS Campus Connect & Student Portal',
    subtitle: 'All-in-one Academic & Timetable Utility for CAIAS BCA Students',
    category: 'Academic',
    status: 'In Progress',
    progressPercentage: 65,
    description:
      'A dedicated smart companion web application tailored for CAIAS students. It provides automated class timetable reminders, subject-wise attendance tracking, assignment deadlines calendar, and instant access to semester study notes.',
    plannedFeatures: [
      'Smart attendance percentage calculator with warning alerts below 75%',
      'Interactive semester timetable with real-time subject & lecture room reminders',
      'Curated notes repository with subject-wise categorization for 1st year BCA subjects',
      'Clean offline-first dashboard caching schedule locally',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'Lucide Icons'],
    role: 'Lead Developer & UI Designer',
    timeline: 'Q1 - Q2 2025',
    motivation:
      'As a 1st-year BCA student at CAIAS, I noticed students frequently asking for timetable updates, attendance math, and syllabus notes across multiple chat groups. Building a unified portal simplifies campus life.',
    highlights: [
      'Real-time lecture countdown timer',
      'Attendance deficit / buffer calculator',
      'Clean mobile-first design',
    ],
    iconName: 'GraduationCap',
  },
  {
    id: 'ai-study-planner',
    title: 'Cognitive Study & Task Planner',
    subtitle: 'Adaptive Exam Preparation & Pomodoro Productivity System',
    category: 'AI & Tools',
    status: 'Upcoming',
    progressPercentage: 30,
    description:
      'An intelligent study scheduler that helps college students break down heavy exam syllabi into manageable daily revision blocks with Pomodoro timers, habit tracking, and progress metrics.',
    plannedFeatures: [
      'Syllabus chapter breakdown engine with difficulty weighting',
      'Customizable Pomodoro timer with ambient focus soundscapes',
      'Daily streak counter and weekly revision performance analytics',
      'Exportable revision checklist and PDF summary generation',
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Web Audio API', 'Recharts'],
    role: 'Solo Creator',
    timeline: 'Q2 2025',
    motivation:
      'Balancing multiple college subjects and practical programming sessions requires consistent daily habits and structured time allocation.',
    highlights: [
      'Visual revision heatmaps',
      'Gamified daily study target milestones',
      'Distraction-free focus mode',
    ],
    iconName: 'Sparkles',
  },
  {
    id: 'algo-visualizer',
    title: 'Algorithm & Data Structure Lab',
    subtitle: 'Interactive Sorting & Graph Traversal Visual Playground',
    category: 'Utility',
    status: 'Planned',
    progressPercentage: 15,
    description:
      'An interactive visual simulator for classic algorithms taught in BCA curriculum—including Bubble Sort, Quick Sort, Merge Sort, Binary Search, and Tree traversals—with step-by-step code execution.',
    plannedFeatures: [
      'Step-by-step visual animation for sorting and searching routines',
      'Speed controller and custom array generator',
      'Side-by-side C / C++ / Python pseudocode line highlighter',
      'Time and space complexity cheat sheet with big-O comparisons',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Canvas API'],
    role: 'Concept & Frontend Architecture',
    timeline: 'Q3 2025',
    motivation:
      'Visualizing memory states and pointer movements makes understanding Data Structures in BCA coursework dramatically faster and more intuitive.',
    highlights: [
      'Live execution step controls (Play, Pause, Step Next, Reset)',
      'Array comparison and swap audio-visual cues',
      'Interactive complexity graph',
    ],
    iconName: 'Cpu',
  },
  {
    id: 'student-expense-split',
    title: 'PeerSplit: Hostel & College Expense Splitter',
    subtitle: 'Frictionless Group Expense Tracker for College Friends',
    category: 'Web App',
    status: 'Planned',
    progressPercentage: 20,
    description:
      'A streamlined expense splitting web app designed specifically for student groups, canteen bill splits, project printing costs, and hostel groceries with instant UPI payment QR generation.',
    plannedFeatures: [
      'Group expense logging with unequal and equal split algorithms',
      'Automatic settlement calculation with minimum transaction paths',
      'One-click UPI QR code generator for direct Google Pay / PhonePe transfers',
      'Offline sync and shareable WhatsApp debt summary receipts',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'UPI QR Generator', 'PWA'],
    role: 'Developer',
    timeline: 'Q3 2025',
    motivation:
      'College hangouts and group assignments often leave messy calculations; this app provides a clean, zero-friction settlement experience.',
    highlights: [
      'Zero login required for quick group calculations',
      'Direct UPI deep-linking for instant repayment',
      'Exportable CSV and image summary receipt',
    ],
    iconName: 'Receipt',
  },
  {
    id: 'chirag-portfolio-v1',
    title: 'Chirag K Interactive Portfolio',
    subtitle: 'Modern Responsive Web Portfolio & Profile Showcase',
    category: 'Web App',
    status: 'Completed',
    progressPercentage: 100,
    description:
      'My bespoke personal developer portfolio showcasing my academic journey at CAIAS, upcoming software projects, technical skills, core strengths, and interactive hobbies.',
    plannedFeatures: [
      'Interactive project roadmap with live progress tracking',
      'Dynamic theme switcher with high-contrast accessibility',
      'Interactive strength and hobby showcase modules',
      'Print-ready professional resume viewer with instant export',
      'Direct contact triggers for WhatsApp, phone, and email',
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide Icons'],
    role: 'Designer & Full Implementation',
    timeline: 'Current',
    motivation:
      'To establish a standout digital presence early in my 1st year of BCA and share my learning journey with professors, peers, and tech recruiters.',
    highlights: [
      'Fluid responsive layout across mobile and desktop',
      'Clean typography and mathematically balanced spacing',
      'One-tap contact actions',
    ],
    iconName: 'Layers',
  },
];

export const strengthsData: Strength[] = [
  {
    id: 'problem-solving',
    title: 'Analytical Problem Solving & Logic',
    description:
      'Breaking down complex programming problems into modular, logical steps with high attention to edge cases.',
    iconName: 'Brain',
    level: 90,
    traits: ['Algorithmic Thinking', 'Debugging Tenacity', 'Root Cause Analysis', 'Structured Flowcharts'],
    category: 'Analytical',
    realLifeExample:
      'Systematically debugging complex nested loop errors and pointer bugs during C/C++ coursework lab sessions.',
  },
  {
    id: 'fast-learner',
    title: 'Fast Learner & Technological Adaptability',
    description:
      'Rapidly grasping new programming paradigms, frameworks, and dev tools through hands-on documentation and building.',
    iconName: 'Zap',
    level: 92,
    traits: ['Self-Taught Drive', 'Docs Reading', 'Curiosity-First Mindset', 'Quick Tool Mastery'],
    category: 'Technical',
    realLifeExample:
      'Learned modern React, TypeScript, and Tailwind CSS fundamentals independently in my 1st year alongside college syllabus.',
  },
  {
    id: 'consistency-discipline',
    title: 'Dedication & Work Ethic',
    description:
      'Committed to regular coding practice, meeting academic deadlines, and refining code quality through continuous iteration.',
    iconName: 'Flame',
    level: 88,
    traits: ['Daily Practice', 'Deadline Reliability', 'Attention to Detail', 'Perseverance'],
    category: 'Execution',
    realLifeExample:
      'Maintaining a structured daily routine balancing BCA lectures at CAIAS with self-directed software development projects.',
  },
  {
    id: 'teamwork-communication',
    title: 'Collaboration & Active Communication',
    description:
      'Communicating technical ideas clearly, listening attentively in team discussions, and collaborating effectively on group assignments.',
    iconName: 'Users',
    level: 86,
    traits: ['Active Listening', 'Peer Mentoring', 'Constructive Feedback', 'Team Harmony'],
    category: 'Interpersonal',
    realLifeExample:
      'Leading peer study sessions and coordinating collaborative lab assignments with classmates at CAIAS.',
  },
  {
    id: 'ui-ux-craft',
    title: 'Eye for Clean UI & User Experience',
    description:
      'Designing intuitive, aesthetic, and responsive user interfaces that emphasize readability, contrast, and smooth interactions.',
    iconName: 'Palette',
    level: 85,
    traits: ['Visual Hierarchy', 'Typography Balance', 'Responsive Design', 'Accessibility'],
    category: 'Technical',
    realLifeExample:
      'Crafting clean, accessible web layouts with mathematical spacing and pleasing color harmonies.',
  },
  {
    id: 'resilience',
    title: 'Resilience & Growth Mindset',
    description:
      'Embracing challenges and compiler errors as valuable learning opportunities to strengthen foundational fundamentals.',
    iconName: 'ShieldCheck',
    level: 94,
    traits: ['Grace Under Pressure', 'Continuous Improvement', 'Reflective Thinking', 'Optimism'],
    category: 'Execution',
    realLifeExample:
      'Iterating through challenging algorithm problems until finding optimal time and space complexity solutions.',
  },
];

export const hobbiesData: Hobby[] = [
  {
    id: 'coding-experiments',
    title: 'Coding & Mini-Project Prototyping',
    category: 'Technology',
    iconName: 'Code',
    description:
      'Experimenting with new web APIs, building small productivity scripts, and testing out modern frontend components.',
    favoriteAspect: 'The thrill of seeing lines of logic transform into a functional interactive tool.',
    tags: ['Web Dev', 'Scripting', 'UI Components', 'Open Source'],
    statLabel: 'Focus Habit',
    statValue: 'Daily Builder',
  },
  {
    id: 'tech-reading',
    title: 'Tech Exploration & Computing Trends',
    category: 'Learning',
    iconName: 'BookOpen',
    description:
      'Reading articles, watching tech deep-dives, and keeping up with the latest advancements in AI, software engineering, and hardware.',
    favoriteAspect: 'Discovering how modern large-scale systems and web architectures are built.',
    tags: ['Tech Blogs', 'AI Innovations', 'Developer Docs', 'Tech Podcasts'],
    statLabel: 'Curiosity Score',
    statValue: 'Infinite',
  },
  {
    id: 'gaming-strategy',
    title: 'Strategic & Tactical Gaming',
    category: 'Recreation',
    iconName: 'Gamepad2',
    description:
      'Playing strategy and team-based games that sharpen situational awareness, reflex coordination, and tactical decision-making.',
    favoriteAspect: 'Collaborating with teammates under pressure to achieve strategic objectives.',
    tags: ['Strategy', 'Team Play', 'Focus', 'Reflexes'],
    statLabel: 'Mindset',
    statValue: 'Tactical & Calm',
  },
  {
    id: 'music-audio',
    title: 'Music & Lo-Fi Focus Soundscapes',
    category: 'Creativity',
    iconName: 'Headphones',
    description:
      'Listening to deep focus lo-fi, instrumental tracks, and diverse music genres to maintain deep work states during coding.',
    favoriteAspect: 'Creating the perfect auditory backdrop for sustained problem-solving.',
    tags: ['Lo-Fi Beats', 'Deep Focus', 'Instrumental', 'Soundtracks'],
    statLabel: 'Playlist State',
    statValue: 'Always On',
  },
  {
    id: 'fitness-sports',
    title: 'Fitness & Active Lifestyle',
    category: 'Wellness',
    iconName: 'Activity',
    description:
      'Engaging in regular physical workouts and outdoor sports to stay energized, healthy, and mentally sharp.',
    favoriteAspect: 'Physical exertion clears the mind and recharges problem-solving stamina.',
    tags: ['Workouts', 'Outdoor Sports', 'Energy', 'Mental Clarity'],
    statLabel: 'Energy Boost',
    statValue: '100% Recharge',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming & Scripting',
    skills: [
      { name: 'C Programming', level: 'Core Foundation', percentage: 85, icon: 'FileCode' },
      { name: 'C++', level: 'OOP & Logic', percentage: 78, icon: 'Code2' },
      { name: 'Python', level: 'Scripting & Basics', percentage: 75, icon: 'Terminal' },
      { name: 'JavaScript (ES6+)', level: 'Web Logic', percentage: 82, icon: 'FileJson' },
      { name: 'TypeScript', level: 'Type-Safe Dev', percentage: 76, icon: 'Shield' },
    ],
  },
  {
    title: 'Web & Frontend Development',
    skills: [
      { name: 'HTML5 & Semantic Web', level: 'Proficient', percentage: 92, icon: 'Globe' },
      { name: 'CSS3 & Responsive Design', level: 'Proficient', percentage: 88, icon: 'Layout' },
      { name: 'Tailwind CSS', level: 'Modern Styling', percentage: 86, icon: 'Sparkles' },
      { name: 'React.js', level: 'Component Architecture', percentage: 80, icon: 'Atom' },
      { name: 'DOM Manipulation & APIs', level: 'Interactive UI', percentage: 84, icon: 'Layers' },
    ],
  },
  {
    title: 'Core Computing & Tools',
    skills: [
      { name: 'Git & GitHub', level: 'Version Control', percentage: 80, icon: 'GitBranch' },
      { name: 'Database / SQL (DBMS)', level: 'Relational Queries', percentage: 75, icon: 'Database' },
      { name: 'Data Structures Fundamentals', level: 'Academic Core', percentage: 76, icon: 'Binary' },
      { name: 'VS Code & DevTools', level: 'Workflow Optimization', percentage: 90, icon: 'Wrench' },
      { name: 'Linux / Command Line', level: 'Basic Shell Commands', percentage: 72, icon: 'Terminal' },
    ],
  },
];
