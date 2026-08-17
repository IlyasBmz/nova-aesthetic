import type { ResultItem } from "@/types/content";
import { images } from "./images";

export const resultCategories = [
  "lips",
  "anti-wrinkle",
  "dermal-filler",
  "skin",
  "facial-contouring",
] as const;

export const results: ResultItem[] = [
  {
    id: "result-lips-1",
    category: { en: "Lips", fr: "Lèvres" },
    treatment: { en: "Lip Filler", fr: "Acide Hyaluronique Lèvres" },
    description: {
      en: "Subtle volume and improved symmetry, designed to enhance a natural lip shape.",
      fr: "Volume subtil et symétrie améliorée, pour sublimer une forme de lèvres naturelle.",
    },
    image: images.editorialPortraitBlush,
  },
  {
    id: "result-anti-wrinkle-1",
    category: { en: "Anti-Wrinkle", fr: "Anti-Rides" },
    treatment: { en: "Anti-Wrinkle Treatment", fr: "Traitement Anti-Rides" },
    description: {
      en: "Softened forehead lines with expression left fully intact.",
      fr: "Rides du front atténuées, expression du visage pleinement préservée.",
    },
    image: images.naturalSkinPortrait,
  },
  {
    id: "result-dermal-filler-1",
    category: { en: "Dermal Filler", fr: "Comblement Dermique" },
    treatment: { en: "Cheek Filler", fr: "Comblement des Pommettes" },
    description: {
      en: "Restored midface volume for a softly lifted, natural contour.",
      fr: "Volume du tiers moyen du visage restauré, pour un contour rehaussé et naturel.",
    },
    image: images.hairBlushBackdrop,
  },
  {
    id: "result-skin-1",
    category: { en: "Skin", fr: "Peau" },
    treatment: { en: "Skin Boosters", fr: "Boosters de Peau" },
    description: {
      en: "Improved hydration and texture after a short course of treatment.",
      fr: "Hydratation et texture améliorées après un court programme de soins.",
    },
    image: images.lifestyleConfidentWoman,
  },
  {
    id: "result-facial-contouring-1",
    category: { en: "Facial Contouring", fr: "Contouring du Visage" },
    treatment: { en: "Chin & Jawline Filler", fr: "Comblement Menton et Mâchoire" },
    description: {
      en: "A firmer, more defined jawline with results that move naturally.",
      fr: "Une mâchoire plus ferme et définie, avec un résultat au mouvement naturel.",
    },
    image: images.goldenHourPortrait,
  },
  {
    id: "result-skin-2",
    category: { en: "Skin", fr: "Peau" },
    treatment: { en: "Chemical Peel", fr: "Peeling Chimique" },
    description: {
      en: "Brighter, more even tone revealed after a tailored peeling programme.",
      fr: "Teint plus lumineux et unifié révélé après un programme de peeling personnalisé.",
    },
    image: images.naturalSkinPortrait,
  },
  {
    id: "result-anti-wrinkle-2",
    category: { en: "Anti-Wrinkle", fr: "Anti-Rides" },
    treatment: { en: "Anti-Wrinkle Treatment", fr: "Traitement Anti-Rides" },
    description: {
      en: "Softened crow's feet for a brighter, more rested eye area.",
      fr: "Pattes d'oie atténuées, pour un regard plus lumineux et reposé.",
    },
    image: images.editorialPortraitBlush,
  },
  {
    id: "result-dermal-filler-2",
    category: { en: "Dermal Filler", fr: "Comblement Dermique" },
    treatment: { en: "Nasolabial Filler", fr: "Comblement des Sillons Nasogéniens" },
    description: {
      en: "Softened nasolabial folds through restored midface support.",
      fr: "Sillons nasogéniens atténués grâce à un soutien restauré du tiers moyen du visage.",
    },
    image: images.lifestyleConfidentWoman,
  },
];
