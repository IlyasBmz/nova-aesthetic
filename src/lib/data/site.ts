export const site = {
  name: "Nova Aesthetic",
  url: "https://novaaesthetic.example.com",
  phone: "+44 20 7946 0958",
  phoneHref: "tel:+442079460958",
  email: "hello@novaaesthetic.com",
  whatsappNumber: "212780074484",
  address: {
    line1: "42 Wimpole Street",
    line2: "Marylebone",
    city: "London",
    postcode: "W1G 8AN",
    country: "United Kingdom",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=42+Wimpole+Street+London+W1G+8AN&output=embed",
  mapDirectionsUrl: "https://www.google.com/maps?q=42+Wimpole+Street+London+W1G+8AN",
  social: {
    instagram: "https://instagram.com/novaaesthetic",
    facebook: "https://facebook.com/novaaesthetic",
    tiktok: "https://tiktok.com/@novaaesthetic",
  },
  instagramHandle: "@novaaesthetic",
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}`;

export const footerTreatmentSlugs = [
  "anti-wrinkle",
  "lip-filler",
  "dermal-filler",
  "skin-boosters",
  "microneedling",
  "vitamin-injections",
] as const;
