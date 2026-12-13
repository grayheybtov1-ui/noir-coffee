export type Language = 'az' | 'en' | 'ru';

export type LocalizedString = Record<Language, string>;
export type LocalizedStringArray = Record<Language, string[]>;

export interface MenuItem {
  id: string;
  name: LocalizedString;
  category: string;
  price: number;
  description: LocalizedString;
  image: string;
  popular?: boolean;
  tags?: LocalizedStringArray;
}

export interface SignatureCoffee {
  id: string;
  number: string;
  name: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  price: number;
  notes: LocalizedStringArray;
  image: string;
  roastLevel: LocalizedString;
  origin: string;
}

export interface CultureStep {
  step: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  image: string;
  detail: LocalizedString;
}

export interface SpaceGalleryItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
  aspect: string;
}

export interface InstagramPost {
  id: string;
  tag: string;
  image: string;
  likes: number;
}
