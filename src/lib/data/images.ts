import type { ImageAsset } from "@/types/content";

/**
 * Curated, hand-verified Unsplash photography (not random queries) so every
 * placement is on-brand and appropriate. Swap to real clinic photography
 * later by editing `photoId` here — every consumer goes through ClinicImage,
 * so no other file needs to change.
 */
export function unsplashUrl(
  photoId: string,
  { w, h, q = 80 }: { w: number; h?: number; q?: number }
) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    q: String(q),
    w: String(w),
  });
  if (h) params.set("h", String(h));
  return `https://images.unsplash.com/photo-${photoId}?${params.toString()}`;
}

export const images = {
  heroPractitioner: {
    src: "/image/background.jpg",
    alt: {
      en: "Editorial beauty portrait with radiant, natural-looking skin",
      fr: "Portrait beauté éditorial à la peau radieuse et naturelle",
    },
  },
  practitionerWithClient: {
    photoId: "1570172619644-dfd03ed5d881",
    alt: {
      en: "Practitioner applying a facial treatment to a relaxed client",
      fr: "Praticienne appliquant un soin du visage à une cliente détendue",
    },
  },
  injectableTreatment: {
    photoId: "1512290923902-8a9f81dc236c",
    alt: {
      en: "Close-up of a precise facial injectable treatment",
      fr: "Gros plan d'un traitement injectable facial précis",
    },
  },
  dermaplaningTreatment: {
    photoId: "1552693673-1bf958298935",
    alt: {
      en: "Client receiving a refining facial treatment in clinic",
      fr: "Cliente recevant un soin du visage exfoliant en clinique",
    },
  },
  maskApplication: {
    photoId: "1616394584738-fc6e612e71b9",
    alt: {
      en: "Hydrating mask being applied during a skin treatment",
      fr: "Application d'un masque hydratant pendant un soin de la peau",
    },
  },
  naturalSkinPortrait: {
    photoId: "1554151228-14d9def656e4",
    alt: {
      en: "Close-up portrait showing naturally healthy, radiant skin",
      fr: "Portrait en gros plan d'une peau naturellement saine et radieuse",
    },
  },
  editorialPortraitBlush: {
    photoId: "1519699047748-de8e457a634e",
    alt: {
      en: "Editorial beauty portrait against a soft blush backdrop",
      fr: "Portrait beauté éditorial sur fond rose poudré",
    },
  },
  hairBlushBackdrop: {
    photoId: "1522337360788-8b13dee7a37e",
    alt: {
      en: "Woman with flowing hair against a blush pink wall",
      fr: "Femme aux cheveux fluides devant un mur rose poudré",
    },
  },
  lifestyleConfidentWoman: {
    photoId: "1592621385612-4d7129426394",
    alt: {
      en: "Confident, smiling woman relaxed at home",
      fr: "Femme souriante et confiante, détendue chez elle",
    },
  },
  goldenHourPortrait: {
    photoId: "1544005313-94ddf0286df2",
    alt: {
      en: "Natural portrait of a woman in soft golden light",
      fr: "Portrait naturel d'une femme dans une lumière dorée douce",
    },
  },
  vitaminsInCup: {
    photoId: "1584362917165-526a968579e8",
    alt: {
      en: "Assorted vitamin and wellness supplements",
      fr: "Assortiment de vitamines et compléments bien-être",
    },
  },
  vitaminsSpread: {
    photoId: "1512069772995-ec65ed45afd6",
    alt: {
      en: "Close-up of wellness capsules and tablets",
      fr: "Gros plan de gélules et comprimés bien-être",
    },
  },
  consultationNotes: {
    photoId: "1576091160550-2173dba999ef",
    alt: {
      en: "Practitioner taking consultation notes at a laptop",
      fr: "Praticienne prenant des notes de consultation sur un ordinateur",
    },
  },
  spaAmbience: {
    photoId: "1620733723572-11c53f73a416",
    alt: {
      en: "Calming aftercare ambience with candles and soft linen",
      fr: "Ambiance apaisante avec bougies et linge doux",
    },
  },
  hotStoneWellness: {
    photoId: "1600334129128-685c5582fd35",
    alt: {
      en: "Warm stone wellness treatment with orchid petals",
      fr: "Soin bien-être aux pierres chaudes et pétales d'orchidée",
    },
  },
  clinicTreatmentRoom: {
    photoId: "1629909613654-28e377c37b09",
    alt: {
      en: "Bright, immaculate clinic treatment room",
      fr: "Salle de soins de la clinique, lumineuse et impeccable",
    },
  },
  loungeInterior: {
    photoId: "1560750588-73207b1ef5b8",
    alt: {
      en: "Serene clinic lounge with natural textures and greenery",
      fr: "Espace détente serein aux matières naturelles et verdure",
    },
  },
  makeupBrushesFlatlay: {
    photoId: "1596462502278-27bfdc403348",
    alt: {
      en: "Premium beauty tools styled on a neutral backdrop",
      fr: "Outils de beauté haut de gamme sur fond neutre",
    },
  },
  makeupFlowersFlatlay: {
    photoId: "1571875257727-256c39da42af",
    alt: {
      en: "Beauty products styled with soft pink blooms",
      fr: "Produits de beauté mis en scène avec des fleurs roses",
    },
  },
  productOnLinen: {
    photoId: "1620916566398-39f1143ab7be",
    alt: {
      en: "Premium skincare product styled on soft linen",
      fr: "Produit de soin haut de gamme sur linge doux",
    },
  },
  productsOnTowels: {
    photoId: "1601049676869-702ea24cfd58",
    alt: {
      en: "Medical-grade skincare products on folded towels",
      fr: "Produits de soin de qualité médicale sur serviettes pliées",
    },
  },
  teamLead: {
    photoId: "1651008376811-b90baee60c1f",
    alt: {
      en: "Portrait of a Nova Aesthetic lead practitioner",
      fr: "Portrait d'une practicienne principale de Nova Aesthetic",
    },
  },
  teamMemberTwo: {
    photoId: "1643297654416-05795d62e39c",
    alt: {
      en: "Portrait of a Nova Aesthetic practitioner",
      fr: "Portrait d'une practicienne de Nova Aesthetic",
    },
  },
  teamMemberThree: {
    photoId: "1559839734-2b71ea197ec2",
    alt: {
      en: "Portrait of a Nova Aesthetic practitioner",
      fr: "Portrait d'une practicienne de Nova Aesthetic",
    },
  },
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
