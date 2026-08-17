import type { FaqCategory } from "@/types/content";

export const faqCategories: FaqCategory[] = [
  {
    id: "general",
    title: { en: "General", fr: "Général" },
    items: [
      {
        question: {
          en: "What happens during a consultation?",
          fr: "Que se passe-t-il pendant une consultation ?",
        },
        answer: {
          en: "We take time to understand your skin, features and goals, review any relevant medical history, and talk openly through suitable options — including when a treatment isn't right for you. You'll leave with a clear plan and no obligation to book anything further.",
          fr: "Nous prenons le temps de comprendre votre peau, vos traits et vos objectifs, passons en revue votre historique médical pertinent, et échangeons ouvertement sur les options adaptées — y compris lorsqu'un traitement ne vous convient pas. Vous repartez avec un plan clair, sans aucune obligation.",
        },
      },
      {
        question: {
          en: "How do I know which treatment is right for me?",
          fr: "Comment savoir quel traitement me convient ?",
        },
        answer: {
          en: "This is exactly what your consultation is for. We'll discuss your goals honestly and recommend only what genuinely suits your features, skin and expectations.",
          fr: "C'est précisément l'objet de votre consultation. Nous échangeons honnêtement sur vos objectifs et ne recommandons que ce qui convient réellement à vos traits, votre peau et vos attentes.",
        },
      },
      {
        question: {
          en: "How long does treatment take?",
          fr: "Combien de temps dure un traitement ?",
        },
        answer: {
          en: "Most treatments take between 15 and 60 minutes. Exact timings are listed on each treatment page, and we'll confirm yours during consultation.",
          fr: "La plupart des traitements durent entre 15 et 60 minutes. Les durées précises figurent sur chaque page de traitement, et nous confirmons la vôtre en consultation.",
        },
      },
      {
        question: {
          en: "Is there downtime?",
          fr: "Y a-t-il une période d'éviction sociale ?",
        },
        answer: {
          en: "This varies by treatment — some have none at all, while others involve mild redness or swelling for a few days. Downtime is always detailed on the relevant treatment page.",
          fr: "Cela varie selon le traitement — certains n'impliquent aucune éviction, d'autres une légère rougeur ou un gonflement pendant quelques jours. Les détails figurent toujours sur la page du traitement concerné.",
        },
      },
      {
        question: {
          en: "When will I see results?",
          fr: "Quand vais-je voir les résultats ?",
        },
        answer: {
          en: "Timelines differ by treatment — some show results immediately, others develop gradually over days or weeks. We'll always give you a realistic timeframe during consultation.",
          fr: "Les délais varient selon le traitement — certains montrent des résultats immédiats, d'autres évoluent progressivement sur plusieurs jours ou semaines. Nous vous donnons toujours un délai réaliste en consultation.",
        },
      },
    ],
  },
  {
    id: "anti-wrinkle",
    title: { en: "Anti-Wrinkle", fr: "Anti-Rides" },
    items: [
      {
        question: {
          en: "How long do results last?",
          fr: "Combien de temps durent les résultats ?",
        },
        answer: {
          en: "Most clients see results last around 3–4 months, after which the muscle gradually regains movement.",
          fr: "La plupart des clientes constatent des résultats durant environ 3 à 4 mois, après quoi le muscle retrouve progressivement sa mobilité.",
        },
      },
      {
        question: {
          en: "When do results appear?",
          fr: "Quand les résultats apparaissent-ils ?",
        },
        answer: {
          en: "You'll typically start to notice softening from day 3, with the full effect visible by day 14.",
          fr: "L'atténuation est généralement perceptible dès le 3ᵉ jour, avec un effet complet visible au bout de 14 jours.",
        },
      },
    ],
  },
  {
    id: "fillers",
    title: { en: "Fillers", fr: "Comblement" },
    items: [
      {
        question: {
          en: "Are fillers painful?",
          fr: "Les injections sont-elles douloureuses ?",
        },
        answer: {
          en: "A numbing cream is applied beforehand for most filler treatments, so discomfort is generally minimal and well tolerated.",
          fr: "Une crème anesthésiante est appliquée au préalable pour la plupart des traitements, rendant l'inconfort généralement minime et bien toléré.",
        },
      },
      {
        question: {
          en: "How long do fillers last?",
          fr: "Combien de temps dure un comblement ?",
        },
        answer: {
          en: "This depends on the area treated and product used, typically ranging from 6 to 18 months.",
          fr: "Cela dépend de la zone traitée et du produit utilisé, généralement de 6 à 18 mois.",
        },
      },
      {
        question: {
          en: "Is there swelling?",
          fr: "Y a-t-il un gonflement ?",
        },
        answer: {
          en: "Some mild swelling or bruising is normal in the first 24–48 hours and settles quickly.",
          fr: "Un léger gonflement ou une ecchymose sont normaux durant les 24 à 48 premières heures et se résorbent rapidement.",
        },
      },
    ],
  },
  {
    id: "skin",
    title: { en: "Skin", fr: "Peau" },
    items: [
      {
        question: {
          en: "How many treatments will I need?",
          fr: "Combien de séances sont nécessaires ?",
        },
        answer: {
          en: "This depends on your skin and goals. Many skin treatments work best as a short course, which we'll recommend clearly during your consultation.",
          fr: "Cela dépend de votre peau et de vos objectifs. De nombreux soins de la peau sont plus efficaces en programme court, que nous recommandons clairement en consultation.",
        },
      },
    ],
  },
  {
    id: "booking",
    title: { en: "Booking", fr: "Réservation" },
    items: [
      {
        question: {
          en: "How do I book?",
          fr: "Comment réserver ?",
        },
        answer: {
          en: "You can request a consultation directly through our contact or booking page, or message us on WhatsApp — we'll confirm your appointment shortly after.",
          fr: "Vous pouvez demander une consultation directement via notre page contact ou réservation, ou nous écrire sur WhatsApp — nous confirmons votre rendez-vous rapidement.",
        },
      },
      {
        question: {
          en: "Can I change my appointment?",
          fr: "Puis-je modifier mon rendez-vous ?",
        },
        answer: {
          en: "Yes, just get in touch as early as possible and we'll happily help you find a new time.",
          fr: "Oui, contactez-nous dès que possible et nous vous aiderons volontiers à trouver un nouveau créneau.",
        },
      },
      {
        question: {
          en: "What happens if I need to cancel?",
          fr: "Que se passe-t-il en cas d'annulation ?",
        },
        answer: {
          en: "We understand plans change — please let us know as soon as you can so we can offer your slot to another client.",
          fr: "Nous comprenons que les imprévus arrivent — merci de nous prévenir dès que possible afin de proposer votre créneau à une autre cliente.",
        },
      },
    ],
  },
];
