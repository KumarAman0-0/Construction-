export type ProjectCategory = 'all' | 'commercial' | 'residential' | 'industrial' | 'turnkey';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  location: string;
  area: string;
  year: string;
  value: string;
  storeys?: string;
  image: string;
  description: string;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: 'Building2' | 'Home' | 'Factory' | 'Wrench' | 'Compass' | 'DraftingCompass';
  features: string[];
  metrics: string;
}

export interface StatItem {
  number: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  projectType: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  img: string;
  alt: string;
  featured?: boolean;
}

export interface Certification {
  name: string;
  label: string;
}

export interface QuotePrefill {
  service?: string;
  area?: string;
  summary?: string;
}
