export type Locale = 'en' | 'bn';

export interface LocalizedString {
  en: string;
  bn: string;
}

export type VerificationStatus =
  | 'owner-provided-pending-confirmation'
  | 'confirmed'
  | 'hidden-until-confirmed';

export type QualityTier = 'auto' | 'high' | 'balanced' | 'low' | 'static';
export type ResolvedQuality = 'high' | 'balanced' | 'low' | 'static';

export interface SocialLink {
  id: string;
  label: LocalizedString;
  url: string;
}

export interface Profile {
  name: string;
  role: LocalizedString;
  headline: LocalizedString;
  subheading: LocalizedString;
  summary: LocalizedString;
  careerDirection: LocalizedString;
  secondaryFocus: LocalizedString;
  location: LocalizedString;
  email: string;
  /** Path under public/, e.g. "resume/rahul-devdas-cv.pdf". Null until owner supplies a public-safe CV. */
  cvPath: string | null;
  /** Path under public/ for the portrait. Null until owner supplies a photo. */
  portraitPath: string | null;
  socials: SocialLink[];
  verificationStatus: VerificationStatus;
}

export interface Experience {
  id: string;
  role: LocalizedString;
  employer: string;
  location: LocalizedString;
  start: LocalizedString;
  end: LocalizedString;
  current: boolean;
  responsibilities: LocalizedString[];
  verificationStatus: VerificationStatus;
}

export interface SkillGroup {
  id: string;
  title: LocalizedString;
  skills: LocalizedString[];
}

export type ProjectStatus = 'live' | 'prototype' | 'in-development' | 'concept' | 'archived';
export type ProjectCategory = 'web' | 'android' | 'creative';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  description: LocalizedString;
  purpose: LocalizedString;
  role: LocalizedString;
  technologies: string[];
  demoUrl: string | null;
  repoUrl: string | null;
  verificationStatus: VerificationStatus;
}

export interface MediaItem {
  id: string;
  src: string;
  alt: LocalizedString;
}
