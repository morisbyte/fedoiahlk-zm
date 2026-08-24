export interface Artwork {
  id: string;
  title: string;
  category: 'Paintings' | 'Arabic Calligraphy' | 'Portrait Art' | 'Custom Artwork' | 'Creative Experiments' | 'Sketching' | 'Jewellery Art';
  description: string;
  image: string;
  year: string;
  featured: boolean;
  medium?: string;
  dimensions?: string;
}

export interface TechProject {
  id: string;
  title: string;
  category: 'Web Development' | 'E-Commerce' | 'Meta Ads' | 'Creative Technology' | 'Cybersecurity Learning';
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
  highlights: string[];
  isEducational?: boolean;
}

export interface JourneyStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  year: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Art Exhibition' | 'Competition' | 'Academic' | 'Certification' | 'Course';
  issuerOrOrganization: string;
  date: string;
  description: string;
  credentialUrl?: string;
}

export interface LearningItem {
  id: string;
  title: string;
  category: string;
  progress: number; // percentage
  description: string;
  keyTopics: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  purchaseType: 'Arabic Calligraphy' | 'Custom Painting' | 'Portrait Art' | 'Artisanal Baking';
  review: string;
  rating: number;
  date: string;
}

