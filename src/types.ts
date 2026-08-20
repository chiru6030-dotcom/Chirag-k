export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web App' | 'Academic' | 'AI & Tools' | 'Utility';
  status: 'In Progress' | 'Upcoming' | 'Planned' | 'Completed';
  progressPercentage: number;
  description: string;
  plannedFeatures: string[];
  techStack: string[];
  role: string;
  timeline: string;
  motivation: string;
  githubUrl?: string;
  liveUrl?: string;
  iconName: string;
  highlights: string[];
}

export interface Strength {
  id: string;
  title: string;
  description: string;
  iconName: string;
  level: number; // 1-100
  traits: string[];
  category: 'Technical' | 'Analytical' | 'Interpersonal' | 'Execution';
  realLifeExample: string;
}

export interface Hobby {
  id: string;
  title: string;
  category: string;
  iconName: string;
  description: string;
  favoriteAspect: string;
  tags: string[];
  statLabel: string;
  statValue: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: string; // e.g. "Intermediate", "Learning", "Proficient"
    percentage: number;
    icon: string;
  }[];
}

export interface Education {
  degree: string;
  institution: string;
  shortName: string;
  year: string;
  location: string;
  status: string;
  description: string;
  keySubjects: string[];
  highlights: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}
