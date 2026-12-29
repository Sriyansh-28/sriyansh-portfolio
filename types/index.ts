import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  highlight?: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Verification URL or a hosted certificate file. */
  url: string;
  urlLabel?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  /** The discipline / type of work the project is built on. */
  field: string;
  /** How the project applies in its respective field. */
  application: string;
  stack: string[];
  highlights: string[];
  metrics?: ProjectMetric[];
  certificates?: Certificate[];
  githubUrl?: string;
  liveUrl?: string;
  /** Button text for liveUrl. Defaults to "Live Demo". */
  liveLabel?: string;
  featured?: boolean;
  accent: "primary" | "accent";
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Publication {
  title: string;
  status: string;
  venue: string;
  date: string;
  description: string;
  url?: string;
  certificate?: Certificate;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  badge: string;
  highlight: string;
  description: string;
  tags: string[];
  accent: "primary" | "accent";
}

export interface Repo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
  topics: string[];
}
