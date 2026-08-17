import { defineRouting } from "next-intl/routing";

export const locales = ["en", "fr"] as const;
export type AppLocale = (typeof locales)[number];
export const defaultLocale: AppLocale = "en";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  localeCookie: {
    name: "NOVA_LOCALE",
  },
  pathnames: {
    "/": "/",
    "/about": {
      en: "/about",
      fr: "/a-propos",
    },
    "/treatments": {
      en: "/treatments",
      fr: "/traitements",
    },
    "/treatments/[slug]": {
      en: "/treatments/[slug]",
      fr: "/traitements/[slug]",
    },
    "/pricing": {
      en: "/pricing",
      fr: "/tarifs",
    },
    "/results": {
      en: "/results",
      fr: "/resultats",
    },
    "/faqs": {
      en: "/faqs",
      fr: "/faq",
    },
    "/contact": {
      en: "/contact",
      fr: "/contact",
    },
    "/book-consultation": {
      en: "/book-consultation",
      fr: "/prendre-rendez-vous",
    },
    "/aftercare": {
      en: "/aftercare",
      fr: "/apres-soins",
    },
    "/privacy-policy": {
      en: "/privacy-policy",
      fr: "/politique-de-confidentialite",
    },
    "/terms-conditions": {
      en: "/terms-conditions",
      fr: "/conditions-generales",
    },
    "/cookie-policy": {
      en: "/cookie-policy",
      fr: "/politique-de-cookies",
    },
  },
});
