export type NavSection = 'home' | 'features' | 'pricing' | 'case-studies' | 'faq' | 'demo';

export interface RoomStatus {
  id: string;
  name: string;
  status: 'Clean' | 'Occupied' | 'Vacant' | 'Dirty' | 'Maintenance';
  type: string;
  guest?: string;
  rate: number;
}

export interface CaseStudy {
  id: string;
  propertyName: string;
  type: string;
  location: string;
  units: number;
  heroStat: string;
  statLabel: string;
  quote: string;
  author: string;
  role: string;
  before: string;
  after: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'setup' | 'sync' | 'pricing' | 'features';
}
