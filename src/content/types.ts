export type Locale = 'es' | 'en';
export type Mode = 'frontend' | 'backend';

export interface Job {
  id: string;
  company: string;
  role: string;
  period: string;
  place: string;
  summary: string;
  bullets: string[];
}

export interface Project {
  id: string;
  name: string;
  kind: string;
  /** One-line description per lens: each view tells the same project differently. */
  summary: Record<Mode, string>;
  highlights: Record<Mode, string[]>;
  status: string;
}

export interface Credential {
  id: string;
  title: string;
  institution: string;
  period: string;
  /** Short human note, e.g. "completed" / "partially studied". */
  note?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Copy {
  meta: { title: string; description: string };
  ui: {
    skipToContent: string;
    modeGroup: string;
    frontend: string;
    backend: string;
    langGroup: string;
    themeDark: string;
    menu: string;
    revealEmail: string;
    copyEmail: string;
    emailCopied: string;
    detail: string;
    emailLabel: string;
  };
  name: string;
  role: string;
  location: string;
  sections: {
    experience: string;
    projects: string;
    education: string;
    other: string;
    skills: string;
    contact: string;
    languages: string;
  };
  lens: Record<Mode, { tagline: string; intro: string; skills: SkillGroup[] }>;
  jobs: Job[];
  projects: Project[];
  education: Credential[];
  languages: { label: string; level: string }[];
  contact: { lead: Record<Mode, string>; note: string };
}
