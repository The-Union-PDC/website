export type Language = 'en' | 'es-MX';

export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
  platform: 'Google' | 'Facebook' | 'TripAdvisor' | 'Yelp';
  imageUrl?: string; // Optional profile image URL
  reviewUrl?: string; // Optional direct link to the review
}

export interface NavLink {
  label: { en: string; 'es-MX': string };
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}