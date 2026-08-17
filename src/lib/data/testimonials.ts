import type { Testimonial } from "@/types/content";

export const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    rating: 5,
    treatment: { en: "Anti-Wrinkle Treatment", fr: "Traitement Anti-Rides" },
    quote: {
      en: "From my first consultation, I felt completely listened to. The results are subtle, natural and exactly what I wanted.",
      fr: "Dès ma première consultation, je me suis sentie pleinement écoutée. Les résultats sont subtils, naturels et exactement ce que je souhaitais.",
    },
  },
  {
    name: "Emily R.",
    rating: 5,
    treatment: { en: "Lip Filler", fr: "Acide Hyaluronique Lèvres" },
    quote: {
      en: "I was nervous about looking overdone, but the team took their time and the result still looks like me, just a little more defined.",
      fr: "J'avais peur d'un résultat trop marqué, mais l'équipe a pris le temps nécessaire et le résultat me ressemble toujours, en un peu plus défini.",
    },
  },
  {
    name: "Sophie T.",
    rating: 5,
    treatment: { en: "Skin Boosters", fr: "Boosters de Peau" },
    quote: {
      en: "My skin genuinely looks healthier, not just different. Several friends have asked what I've changed about my routine.",
      fr: "Ma peau paraît réellement plus saine, pas seulement différente. Plusieurs amies m'ont demandé ce que j'avais changé dans ma routine.",
    },
  },
  {
    name: "Amina K.",
    rating: 5,
    treatment: { en: "New Client Consultation", fr: "Consultation Nouveau Client" },
    quote: {
      en: "No pressure at all during my consultation — just an honest, thoughtful conversation. That's what made me trust them with my treatment.",
      fr: "Aucune pression durant ma consultation — juste un échange honnête et réfléchi. C'est ce qui m'a donné confiance pour mon traitement.",
    },
  },
];
