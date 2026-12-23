import type { IconType } from 'react-icons';

/** Year and month, e.g. '2025-06'. */
export type YearMonth = `${number}-${number}`;

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroAction {
  label: string;
  /** Actions with a null href are not rendered. */
  href: string | null;
  variant: 'primary' | 'secondary';
  icon: IconType;
  download?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface Profile {
  name: string;
  title: string;
  company: string;
  /** Short availability badge, e.g. 'Open to opportunities'; null hides it. */
  status: string | null;
  /** Download URL of the resume PDF; null hides every resume button. */
  resumeUrl: string | null;
  socials: SocialLink[];
  rotatingTitles: string[];
  tagline: string;
  intro: string;
  stats: HeroStat[];
  actions: HeroAction[];
  /** One entry per paragraph. Wrap a phrase in **double asterisks** to highlight it. */
  about: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  start: YearMonth;
  /** null while the role is current. */
  end: YearMonth | null;
  /** Short context line shown under the company, e.g. a transfer. */
  note?: string;
  responsibilities: string[];
}

/** 'learning' marks a technology still being learned rather than used hands-on. */
export type SkillStatus = 'hands-on' | 'learning';

export interface Skill {
  name: string;
  icon: IconType;
  /** Brand colour, lightened where the official one is too dark for the theme. */
  color: string;
  status?: SkillStatus;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Capability {
  title: string;
  description: string;
  icon: IconType;
}

export interface LearningItem {
  title: string;
  icon: IconType;
}

export type Platform = 'Web' | 'Mobile' | 'Android';

export interface CaseStudy {
  /** Used in the shareable link, e.g. #case-study/gtms. */
  slug: string;
  meta: { label: string; value: string }[];
  overview: string[];
  problem: string[];
  solution: string;
  solutionPoints?: string[];
  responsibilities: string[];
  modules: { title: string; items: string[] }[];
  architecture: string[];
  challenges: { title: string; description: string }[];
  techStack: { title: string; items: string[] }[];
  mobile?: string[];
  scalability?: { points: string[]; note?: string };
  /** Planned work only; shown under a "Planned" label. */
  roadmap?: string[];
  status: string;
}

export interface Project {
  title: string;
  shortName?: string;
  /** Cover image; projects without one show a title tile until it is added. */
  image?: string;
  imageAlt?: string;
  description: string;
  technologies: string[];
  label?: string;
  platforms?: Platform[];
  highlights?: string[];
  link?: string;
  caseStudy?: CaseStudy;
}
