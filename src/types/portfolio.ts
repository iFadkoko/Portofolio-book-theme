/**
 * Portfolio Data & Editorial Book Schema
 * ---------------------------------------------------------------------------
 * Central TypeScript definitions for the 6-page interactive 3D book portfolio.
 * Edit the actual content in `src/data/portfolio.ts`.
 */

/** Page numbers 1 through 6 corresponding to the six spreads of the book. */
export type PageId = 1 | 2 | 3 | 4 | 5 | 6;

export type PageSlug =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact';

export type PaperTextureVariant =
  | 'cream'
  | 'vintage'
  | 'grid'
  | 'kraft'
  | 'linen'
  | 'watercolor';

/** Navigation & chapter metadata for each page of the book. */
export interface BookPageMeta {
  id: PageId;
  slug: PageSlug;
  /** Roman numeral chapter marker, e.g. "I", "II", ... "VI". */
  numeral: string;
  /** Primary display title shown in the Navbar and page header. */
  title: string;
  /** Concise label for compact navigation tabs. */
  shortLabel: string;
  /** French editorial subtitle for the Bossa Nova / Jazz magazine aesthetic. */
  frenchTag: string;
  /** Brief one-line description of the chapter. */
  subtitle: string;
  /** Paper texture class token used for the page background. */
  paperVariant: PaperTextureVariant;
}

export interface SiteMeta {
  siteTitle: string;
  siteDescription: string;
  bookSpineTitle: string;
  editionYear: string;
  colophon: string;
}

/* ---------------------------------------------------------------------------
 * Page 1: Hero
 * ------------------------------------------------------------------------- */

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroData {
  editionLabel: string;
  greeting: string;
  fullName: string;
  monogram: string;
  roleTitle: string;
  tagline: string;
  location: string;
  availabilityBadge: string;
  quote: string;
  quoteAuthor: string;
  ctaPrimary: {
    label: string;
    targetPage: PageId;
  };
  ctaSecondary: {
    label: string;
    targetPage: PageId;
  };
  /** Path under `public/` for the desk book stack illustration. */
  deskIllustrationPath: string;
  stats: HeroStat[];
}

/* ---------------------------------------------------------------------------
 * Page 2: About + Pas Photo
 * ------------------------------------------------------------------------- */

export interface PersonalDetail {
  label: string;
  value: string;
}

export interface EducationEntry {
  institution: string;
  major: string;
  period: string;
  note?: string;
}

export interface PasPhotoConfig {
  /**
   * Set to a path in `public/` (e.g. "/assets/profile/pas-photo.jpg") once you
   * upload your real Pas Photo. When `null`, a styled editorial placeholder
   * portrait frame is rendered automatically.
   */
  imageUrl: string | null;
  alt: string;
  caption: string;
  stampText: string;
  archiveCode: string;
}

export interface AboutData {
  sectionTitle: string;
  frenchSubtitle: string;
  headline: string;
  introParagraphs: string[];
  pasPhoto: PasPhotoConfig;
  personalDetails: PersonalDetail[];
  education: EducationEntry;
  handwrittenNote: {
    title: string;
    body: string;
    signature: string;
  };
  interests: string[];
  rippedNoteAssetPath: string;
}

/* ---------------------------------------------------------------------------
 * Page 3: Skills
 * ------------------------------------------------------------------------- */

export type SkillLevel = 'Core' | 'Proficient' | 'Familiar';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  /** Percentage (0-100) for optional editorial bar/meter visuals. */
  proficiency: number;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  frenchLabel: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillsData {
  sectionTitle: string;
  frenchSubtitle: string;
  intro: string;
  categories: SkillCategory[];
  softSkills: string[];
  currentlyExploring: string[];
}

/* ---------------------------------------------------------------------------
 * Page 4: Portfolio Projects
 * ------------------------------------------------------------------------- */

export type ProjectAccent = 'bordeaux' | 'brass' | 'sage' | 'espresso';

export interface ProjectItem {
  id: string;
  catalogNumber: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  accent: ProjectAccent;
}

export interface ProjectsData {
  sectionTitle: string;
  frenchSubtitle: string;
  intro: string;
  projects: ProjectItem[];
}

/* ---------------------------------------------------------------------------
 * Page 5: Experience (PKL & Part-time)
 * ------------------------------------------------------------------------- */

export type ExperienceType = 'pkl' | 'part-time' | 'freelance' | 'organization';

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  /** Human-readable badge such as "PKL / Internship" or "Part-Time". */
  typeLabel: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  tools: string[];
}

export interface ExperienceData {
  sectionTitle: string;
  frenchSubtitle: string;
  intro: string;
  folderLabel: string;
  folderAssetPath: string;
  items: ExperienceItem[];
}

/* ---------------------------------------------------------------------------
 * Page 6: Reach Out / Contact & Social Media
 * ------------------------------------------------------------------------- */

export type SocialIconKey =
  | 'email'
  | 'github'
  | 'linkedin'
  | 'instagram'
  | 'whatsapp'
  | 'behance'
  | 'globe';

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: string;
  icon: SocialIconKey;
}

export interface ContactData {
  sectionTitle: string;
  frenchSubtitle: string;
  headline: string;
  invitation: string;
  email: string;
  phoneDisplay?: string;
  location: string;
  timezone: string;
  availabilityNote: string;
  envelopeAssetPath: string;
  socials: SocialLink[];
}

/* ---------------------------------------------------------------------------
 * Root Portfolio Aggregate
 * ------------------------------------------------------------------------- */

export interface PortfolioData {
  meta: SiteMeta;
  pages: BookPageMeta[];
  hero: HeroData;
  about: AboutData;
  skills: SkillsData;
  projects: ProjectsData;
  experience: ExperienceData;
  contact: ContactData;
}
