export type Language = 'fa' | 'en';

export type Theme = 'dark' | 'light';

export interface Milestone {
  id: string;
  role: { fa: string; en: string };
  organization: { fa: string; en: string };
  period: { fa: string; en: string };
  type: 'executive' | 'it' | 'operations';
  location: { fa: string; en: string };
  overview: { fa: string; en: string };
  achievements: {
    fa: string[];
    en: string[];
  };
  metrics: {
    fa: string;
    en: string;
  };
}

export interface Competency {
  id: string;
  iconName: string;
  title: { fa: string; en: string };
  tagline: { fa: string; en: string };
  description: { fa: string; en: string };
  impactMetric: { fa: string; en: string };
  deliverables: {
    fa: string[];
    en: string[];
  };
}

export interface Certification {
  id: string;
  title: { fa: string; en: string };
  issuer: { fa: string; en: string };
  year: string;
  category: 'it' | 'management' | 'governance';
  credentialId?: string;
  skills: { fa: string[]; en: string[] };
}

export interface CareerAchievement {
  id: string;
  title: { fa: string; en: string };
  scope: { fa: string; en: string };
  timeframe: { fa: string; en: string };
  challenge: { fa: string; en: string };
  strategicAction: { fa: string; en: string };
  measurableOutcome: { fa: string; en: string };
  image: string;
  tags: { fa: string[]; en: string[] };
}

export interface LeadershipPillar {
  id: string;
  title: { fa: string; en: string };
  principle: { fa: string; en: string };
  description: { fa: string; en: string };
  quote: { fa: string; en: string };
}
