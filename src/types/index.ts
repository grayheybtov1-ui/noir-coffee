export type Language = 'az' | 'en';

export interface MenuItem {
  id: string;
  name: { az: string; en: string };
  category: string;
  price: number;
  description: { az: string; en: string };
  image: string;
  popular?: boolean;
  tags?: { az: string[]; en: string[] };
}

export interface SignatureCoffee {
  id: string;
  number: string;
  name: { az: string; en: string };
  tagline: { az: string; en: string };
  description: { az: string; en: string };
  price: number;
  notes: { az: string[]; en: string[] };
  image: string;
  roastLevel: { az: string; en: string };
  origin: string;
}

export interface CultureStep {
  step: string;
  title: { az: string; en: string };
  subtitle: { az: string; en: string };
  description: { az: string; en: string };
  image: string;
  detail: { az: string; en: string };
}

export interface SpaceGalleryItem {
  id: string;
  title: { az: string; en: string };
  subtitle: { az: string; en: string };
  image: string;
  aspect: string;
}

export interface InstagramPost {
  id: string;
  tag: string;
  image: string;
  likes: number;
}
