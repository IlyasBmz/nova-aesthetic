import type { TeamMember } from "@/types/content";
import { images } from "./images";

export const team: TeamMember[] = [
  {
    id: "founder",
    name: "Dr. Camille Laurent",
    role: {
      en: "Founder & Lead Aesthetic Practitioner",
      fr: "Fondatrice et Praticienne Principale en Esthétique",
    },
    bio: {
      en: "Camille founded Nova Aesthetic on a simple principle: results should look like you, only refined. With a background in aesthetic medicine and a focus on natural-looking outcomes, she leads every treatment plan with honesty and precision.",
      fr: "Camille a fondé Nova Aesthetic sur un principe simple : le résultat doit vous ressembler, en plus raffiné. Forte d'une formation en médecine esthétique et d'une approche centrée sur le naturel, elle conçoit chaque plan de traitement avec honnêteté et précision.",
    },
    image: images.teamLead,
  },
  {
    id: "practitioner-two",
    name: "Dr. Élise Moreau",
    role: {
      en: "Aesthetic Practitioner",
      fr: "Practicienne en Esthétique",
    },
    bio: {
      en: "Élise specialises in facial balancing and skin quality programmes, with a particular focus on helping first-time clients feel comfortable and informed before any treatment.",
      fr: "Élise se spécialise dans l'harmonisation du visage et les programmes de qualité de peau, avec une attention particulière portée aux nouvelles clientes, pour qu'elles se sentent à l'aise et bien informées avant tout traitement.",
    },
    image: images.teamMemberTwo,
  },
  {
    id: "practitioner-three",
    name: "Dr. Naomi Bertrand",
    role: {
      en: "Aesthetic Practitioner",
      fr: "Practicienne en Esthétique",
    },
    bio: {
      en: "Naomi brings a meticulous, detail-focused approach to injectable treatments, with a particular interest in subtle, cumulative skin rejuvenation programmes.",
      fr: "Naomi apporte une approche méticuleuse et précise aux traitements injectables, avec un intérêt particulier pour les programmes de rajeunissement de la peau subtils et progressifs.",
    },
    image: images.teamMemberThree,
  },
];
