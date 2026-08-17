import type { LucideIcon } from "lucide-react";

export type Locale = "en" | "fr";

export type Localized<T> = {
  en: T;
  fr: T;
};

export type LocalizedText = Localized<string>;
export type LocalizedList = Localized<string[]>;

export type TreatmentCategoryId =
  | "facial-aesthetics"
  | "skin-treatments"
  | "wellness-injections"
  | "consultation-aftercare";

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TreatmentProcessStep {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ImageAsset {
  /** images.unsplash.com photo id, e.g. "1522337360788-8b13dee7a37e" */
  photoId?: string;
  /** Local path under /public (e.g. "/image/background.jpg"), used instead of photoId when set */
  src?: string;
  focus?: string;
  alt: LocalizedText;
}

export interface Treatment {
  id: string;
  category: TreatmentCategoryId;
  icon: LucideIcon;
  slug: Localized<string>;
  name: LocalizedText;
  shortDescription: LocalizedText;
  heroImage: ImageAsset;
  overview: LocalizedText;
  benefits: LocalizedList;
  whoItsFor: LocalizedList;
  whatToExpect: LocalizedText;
  process: TreatmentProcessStep[];
  duration: LocalizedText;
  downtime: LocalizedText;
  resultsTimeline: LocalizedText;
  faqs: FaqItem[];
  aftercare: LocalizedList;
  relatedSlugs: string[];
  priceFrom: number;
}

export interface Testimonial {
  name: string;
  quote: LocalizedText;
  treatment: LocalizedText;
  rating: number;
}

export interface FaqCategory {
  id: string;
  title: LocalizedText;
  items: FaqItem[];
}

export interface ResultItem {
  id: string;
  category: LocalizedText;
  treatment: LocalizedText;
  description: LocalizedText;
  image: ImageAsset;
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  image: ImageAsset;
}
