import {
  Sparkles,
  Droplet,
  Droplets,
  Syringe,
  Gem,
  Sun,
  Leaf,
  HeartPulse,
  Calendar,
  ClipboardList,
} from "lucide-react";
import type { Treatment } from "@/types/content";
import { images } from "./images";

/**
 * The single source of truth for every treatment on the site. `relatedSlugs`
 * stores treatment `id`s (not localized slugs) — resolve to a localized
 * slug/name via `getTreatmentById` when rendering related-treatment links.
 */
export const treatments: Treatment[] = [
  // ---------------------------------------------------------------------
  // FACIAL AESTHETICS
  // ---------------------------------------------------------------------
  {
    id: "anti-wrinkle",
    category: "facial-aesthetics",
    icon: Sparkles,
    slug: { en: "anti-wrinkle", fr: "anti-rides" },
    name: { en: "Anti-Wrinkle Treatments", fr: "Traitements Anti-Rides" },
    shortDescription: {
      en: "Soften fine lines while keeping your expression entirely your own.",
      fr: "Atténuez les ridules tout en préservant votre expression naturelle.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Our anti-wrinkle treatments use medical-grade injectables to relax the muscles responsible for expression lines around the forehead, brow and eyes. Every plan is mapped to your own facial movement, so the result reads as rested and refreshed rather than frozen.",
      fr: "Nos traitements anti-rides utilisent des injectables de qualité médicale pour détendre les muscles responsables des rides d'expression au niveau du front, des sourcils et du contour des yeux. Chaque plan est adapté à votre propre mobilité faciale, pour un résultat reposé et naturel plutôt que figé.",
    },
    benefits: {
      en: [
        "Softens fine lines and expression wrinkles",
        "Creates a fresher, more rested appearance",
        "Maintains natural facial movement and expression",
        "Personalised dosing based on your facial structure",
      ],
      fr: [
        "Atténue les ridules et rides d'expression",
        "Offre un teint plus reposé et lumineux",
        "Préserve les mouvements et expressions naturels du visage",
        "Dosage personnalisé selon votre morphologie faciale",
      ],
    },
    whoItsFor: {
      en: [
        "Those noticing forehead, frown or crow's feet lines at rest",
        "First-time clients wanting a subtle, undetectable result",
        "Anyone wanting to soften lines before they deepen further",
      ],
      fr: [
        "Celles qui remarquent des rides du front, du lion ou de la patte d'oie au repos",
        "Les nouvelles clientes souhaitant un résultat subtil et indétectable",
        "Toute personne souhaitant atténuer des rides avant qu'elles ne s'accentuent",
      ],
    },
    whatToExpect: {
      en: "After a discussion of your facial movement and goals, a series of fine injections are placed into the targeted muscles. There is minimal discomfort, no sedation required, and you can return to your day immediately.",
      fr: "Après un échange sur votre mobilité faciale et vos objectifs, une série de micro-injections est réalisée dans les muscles ciblés. L'inconfort est minime, aucune sédation n'est nécessaire, et vous pouvez reprendre vos activités immédiatement.",
    },
    process: [
      {
        title: { en: "Facial assessment", fr: "Évaluation du visage" },
        description: {
          en: "We assess your muscle movement and discuss the result you'd like to see.",
          fr: "Nous évaluons votre mobilité musculaire et échangeons sur le résultat souhaité.",
        },
      },
      {
        title: { en: "Precise injections", fr: "Injections précises" },
        description: {
          en: "Fine needles are used to treat each targeted area with a mapped, symmetrical technique.",
          fr: "De fines aiguilles sont utilisées pour traiter chaque zone ciblée selon une technique cartographiée et symétrique.",
        },
      },
      {
        title: { en: "Review appointment", fr: "Rendez-vous de contrôle" },
        description: {
          en: "We check your results at two weeks and fine-tune if needed.",
          fr: "Nous vérifions vos résultats à deux semaines et ajustons si nécessaire.",
        },
      },
    ],
    duration: { en: "30–45 minutes", fr: "30 à 45 minutes" },
    downtime: { en: "Minimal — most return to normal activities same day", fr: "Minime — reprise des activités le jour même dans la plupart des cas" },
    resultsTimeline: {
      en: "Results develop gradually over 3–14 days and typically last 3–4 months.",
      fr: "Les résultats se développent progressivement sur 3 à 14 jours et durent généralement 3 à 4 mois.",
    },
    faqs: [
      {
        question: { en: "How long do results last?", fr: "Combien de temps durent les résultats ?" },
        answer: {
          en: "Most clients see results last around 3–4 months, after which the muscle gradually regains movement and a top-up can be booked.",
          fr: "La plupart des clientes constatent des résultats durant environ 3 à 4 mois, après quoi le muscle retrouve progressivement sa mobilité et une séance de renouvellement peut être programmée.",
        },
      },
      {
        question: { en: "When do results appear?", fr: "Quand les résultats apparaissent-ils ?" },
        answer: {
          en: "You'll typically start to notice softening from day 3, with the full effect visible by day 14.",
          fr: "L'atténuation est généralement perceptible dès le 3ᵉ jour, avec un effet complet visible au bout de 14 jours.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid lying down or exercising strenuously for 4 hours",
        "Avoid touching or massaging the treated area on the day",
        "Skip saunas, steam rooms and alcohol for 24 hours",
        "Attend your two-week review so we can assess your result",
      ],
      fr: [
        "Évitez de vous allonger ou de pratiquer un sport intense pendant 4 heures",
        "Évitez de toucher ou de masser la zone traitée le jour même",
        "Évitez sauna, hammam et alcool pendant 24 heures",
        "Rendez-vous à votre contrôle de deux semaines pour évaluer le résultat",
      ],
    },
    relatedSlugs: ["dermal-filler", "facial-profiling", "skin-boosters"],
    priceFrom: 150,
  },
  {
    id: "lip-filler",
    category: "facial-aesthetics",
    icon: Droplet,
    slug: { en: "lip-filler", fr: "levres-acide-hyaluronique" },
    name: { en: "Lip Filler", fr: "Acide Hyaluronique Lèvres" },
    shortDescription: {
      en: "Enhance shape, symmetry and hydration, designed around your natural lip line.",
      fr: "Sublimez forme, symétrie et hydratation, dans le respect de votre ligne naturelle.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Using hyaluronic acid filler, we refine lip shape, improve symmetry and restore lost volume and hydration. Designed to enhance your natural lip shape rather than change your appearance completely, every treatment starts with a conversation about the proportions you want to keep.",
      fr: "Grâce à un filler à base d'acide hyaluronique, nous affinons la forme des lèvres, améliorons la symétrie et restaurons le volume et l'hydratation perdus. Conçu pour sublimer la forme naturelle de vos lèvres plutôt que de transformer votre visage, chaque traitement débute par un échange sur les proportions que vous souhaitez conserver.",
    },
    benefits: {
      en: [
        "Enhances natural lip shape and definition",
        "Improves symmetry between the upper and lower lip",
        "Restores hydration and softness",
        "Subtle volume that moves naturally when you speak or smile",
      ],
      fr: [
        "Sublime la forme et la définition naturelles des lèvres",
        "Améliore la symétrie entre lèvre supérieure et inférieure",
        "Restaure hydratation et douceur",
        "Volume subtil qui bouge naturellement au sourire et à la parole",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting more defined lip borders or a fuller profile",
        "Clients noticing lips have thinned or lost hydration with age",
        "Anyone wanting to correct minor asymmetry",
      ],
      fr: [
        "Celles qui souhaitent un contour des lèvres plus défini ou un profil plus plein",
        "Les clientes constatant un amincissement ou une perte d'hydratation des lèvres avec l'âge",
        "Toute personne souhaitant corriger une légère asymétrie",
      ],
    },
    whatToExpect: {
      en: "A topical numbing cream is applied before a fine needle or cannula places filler in small, measured amounts. We check shape and symmetry throughout, so you can see and approve the result as we go.",
      fr: "Une crème anesthésiante est appliquée avant l'injection du filler en petites quantités mesurées, à l'aiguille fine ou à la canule. La forme et la symétrie sont vérifiées à chaque étape, afin que vous puissiez voir et valider le résultat en cours de traitement.",
    },
    process: [
      {
        title: { en: "Numbing & mapping", fr: "Anesthésie et cartographie" },
        description: {
          en: "Topical anaesthetic is applied while we map your natural lip border.",
          fr: "Un anesthésiant topique est appliqué pendant que nous cartographions le contour naturel de vos lèvres.",
        },
      },
      {
        title: { en: "Gradual injection", fr: "Injection progressive" },
        description: {
          en: "Filler is placed in small increments, checking shape and symmetry as we go.",
          fr: "Le filler est injecté par petites quantités, en vérifiant la forme et la symétrie à chaque étape.",
        },
      },
      {
        title: { en: "Final shaping", fr: "Mise en forme finale" },
        description: {
          en: "We gently massage the lips to ensure an even, natural-feeling finish.",
          fr: "Un léger massage des lèvres assure un rendu homogène et naturel au toucher.",
        },
      },
    ],
    duration: { en: "45 minutes", fr: "45 minutes" },
    downtime: { en: "Mild swelling for 24–48 hours", fr: "Léger gonflement pendant 24 à 48 heures" },
    resultsTimeline: {
      en: "Initial results are visible immediately; final shape settles after 2 weeks once swelling resolves.",
      fr: "Les premiers résultats sont visibles immédiatement ; la forme définitive s'installe après 2 semaines, une fois le gonflement résorbé.",
    },
    faqs: [
      {
        question: { en: "Is lip filler painful?", fr: "L'injection est-elle douloureuse ?" },
        answer: {
          en: "A numbing cream is applied beforehand, so most clients describe the sensation as pressure rather than pain.",
          fr: "Une crème anesthésiante est appliquée au préalable ; la plupart des clientes décrivent une sensation de pression plutôt qu'une douleur.",
        },
      },
      {
        question: { en: "How long do fillers last?", fr: "Combien de temps dure le résultat ?" },
        answer: {
          en: "Lip filler typically lasts 6–12 months, depending on your metabolism and the product used.",
          fr: "L'acide hyaluronique pour les lèvres dure généralement de 6 à 12 mois, selon votre métabolisme et le produit utilisé.",
        },
      },
      {
        question: { en: "Is there swelling?", fr: "Y a-t-il un gonflement ?" },
        answer: {
          en: "Some swelling is normal for the first 24–48 hours and settles quickly; ice can help in the first few hours.",
          fr: "Un léger gonflement est normal durant les 24 à 48 premières heures et se résorbe rapidement ; la glace peut aider durant les premières heures.",
        },
      },
    ],
    aftercare: {
      en: [
        "Apply ice in short intervals for the first few hours if swelling occurs",
        "Avoid make-up on the lips for 12 hours",
        "Avoid alcohol and strenuous exercise for 24 hours",
        "Wait until swelling fully settles (around 2 weeks) before judging the final shape",
      ],
      fr: [
        "Appliquez de la glace par courtes périodes durant les premières heures en cas de gonflement",
        "Évitez le maquillage sur les lèvres pendant 12 heures",
        "Évitez l'alcool et le sport intense pendant 24 heures",
        "Attendez la résorption complète du gonflement (environ 2 semaines) avant de juger la forme finale",
      ],
    },
    relatedSlugs: ["dermal-filler", "nasolabial-filler", "skin-boosters"],
    priceFrom: 220,
  },
  {
    id: "dermal-filler",
    category: "facial-aesthetics",
    icon: Syringe,
    slug: { en: "dermal-filler", fr: "comblement-dermique" },
    name: { en: "Dermal Filler", fr: "Comblement Dermique" },
    shortDescription: {
      en: "Restore lost volume and definition across the cheeks, chin and jawline.",
      fr: "Restaurez volume et définition au niveau des pommettes, du menton et de la mâchoire.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Dermal filler uses hyaluronic acid to restore facial volume, sharpen contours and soften the effects of gradual collagen loss. Treatment is fully personalised — from a single area to a broader facial balancing plan — and always guided by your natural bone structure.",
      fr: "Le comblement dermique utilise l'acide hyaluronique pour restaurer le volume du visage, affiner les contours et atténuer les effets de la perte progressive de collagène. Le traitement est entièrement personnalisé — d'une zone unique à un plan d'harmonisation du visage plus complet — et toujours guidé par votre structure osseuse naturelle.",
    },
    benefits: {
      en: [
        "Restores volume lost through the natural ageing process",
        "Sharpens and lifts facial contours",
        "Improves facial balance and proportion",
        "Results tailored to enhance, not alter, your features",
      ],
      fr: [
        "Restaure le volume perdu avec le vieillissement naturel",
        "Affine et rehausse les contours du visage",
        "Améliore l'équilibre et les proportions du visage",
        "Résultats pensés pour sublimer, et non transformer, vos traits",
      ],
    },
    whoItsFor: {
      en: [
        "Those noticing volume loss in the cheeks, temples or chin",
        "Clients wanting more defined facial contours",
        "Anyone seeking a broader facial balancing plan",
      ],
      fr: [
        "Celles qui constatent une perte de volume au niveau des pommettes, tempes ou menton",
        "Les clientes souhaitant des contours du visage plus définis",
        "Toute personne recherchant un plan d'harmonisation du visage plus global",
      ],
    },
    whatToExpect: {
      en: "Following a facial assessment, filler is placed with a needle or blunt cannula depending on the area treated. Most areas are numbed beforehand, and results are visible immediately, ahead of final settling.",
      fr: "Après une évaluation du visage, le filler est injecté à l'aiguille ou à la canule souple selon la zone traitée. La plupart des zones sont anesthésiées au préalable, et les résultats sont visibles immédiatement, avant la stabilisation finale.",
    },
    process: [
      {
        title: { en: "Facial mapping", fr: "Cartographie du visage" },
        description: {
          en: "We assess volume loss and agree the areas and amount of product to be used.",
          fr: "Nous évaluons la perte de volume et définissons ensemble les zones et la quantité de produit à utiliser.",
        },
      },
      {
        title: { en: "Guided injection", fr: "Injection guidée" },
        description: {
          en: "Filler is layered gradually to build natural-looking volume and contour.",
          fr: "Le filler est injecté progressivement, par couches, pour un volume et un contour naturels.",
        },
      },
      {
        title: { en: "Contour check", fr: "Vérification du contour" },
        description: {
          en: "We assess symmetry from multiple angles before you leave.",
          fr: "La symétrie est vérifiée sous plusieurs angles avant votre départ.",
        },
      },
    ],
    duration: { en: "45–60 minutes", fr: "45 à 60 minutes" },
    downtime: { en: "Mild swelling or bruising possible for a few days", fr: "Léger gonflement ou ecchymose possible pendant quelques jours" },
    resultsTimeline: {
      en: "Volume is visible immediately; final result settles over 2–3 weeks.",
      fr: "Le volume est visible immédiatement ; le résultat définitif s'installe sur 2 à 3 semaines.",
    },
    faqs: [
      {
        question: { en: "How long does dermal filler last?", fr: "Combien de temps dure le comblement dermique ?" },
        answer: {
          en: "Depending on the area and product used, results typically last 9–18 months.",
          fr: "Selon la zone et le produit utilisé, les résultats durent généralement de 9 à 18 mois.",
        },
      },
      {
        question: { en: "Will it look natural?", fr: "Le résultat sera-t-il naturel ?" },
        answer: {
          en: "Yes — our approach favours gradual, balanced enhancement so results integrate with your existing features.",
          fr: "Oui — notre approche privilégie une amélioration progressive et équilibrée, pour un résultat en harmonie avec vos traits existants.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid touching or applying pressure to treated areas for 24 hours",
        "Avoid strenuous exercise, alcohol and saunas for 24–48 hours",
        "Sleep with your head slightly elevated the first night if possible",
        "Contact us if you notice unexpected pain, blanching or swelling",
      ],
      fr: [
        "Évitez de toucher ou d'appuyer sur les zones traitées pendant 24 heures",
        "Évitez le sport intense, l'alcool et le sauna pendant 24 à 48 heures",
        "Dormez la tête légèrement surélevée la première nuit si possible",
        "Contactez-nous en cas de douleur inhabituelle, de blanchiment ou de gonflement anormal",
      ],
    },
    relatedSlugs: ["cheek-filler", "chin-jawline", "facial-profiling"],
    priceFrom: 250,
  },
  {
    id: "cheek-filler",
    category: "facial-aesthetics",
    icon: Syringe,
    slug: { en: "cheek-filler", fr: "pommettes" },
    name: { en: "Cheek Filler", fr: "Comblement des Pommettes" },
    shortDescription: {
      en: "Lift and define the midface for a naturally sculpted profile.",
      fr: "Rehaussez et définissez le tiers moyen du visage pour un profil sculpté et naturel.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Cheek filler restores volume to the midface, softly lifting the area and enhancing your natural bone structure. It's a popular way to rebalance the face without surgery, particularly where volume loss has softened cheek definition over time.",
      fr: "Le comblement des pommettes restaure le volume du tiers moyen du visage, le rehaussant en douceur et sublimant votre ossature naturelle. C'est une manière prisée de rééquilibrer le visage sans chirurgie, notamment lorsque la perte de volume a estompé la définition des pommettes au fil du temps.",
    },
    benefits: {
      en: [
        "Restores and lifts midface volume",
        "Enhances natural cheekbone definition",
        "Softens the appearance of nasolabial folds indirectly",
        "Creates a subtle, youthful contour",
      ],
      fr: [
        "Restaure et rehausse le volume du tiers moyen du visage",
        "Sublime la définition naturelle des pommettes",
        "Atténue indirectement les sillons nasogéniens",
        "Crée un contour subtil et jeune",
      ],
    },
    whoItsFor: {
      en: [
        "Those with flatter or softened cheek contours",
        "Clients wanting a subtle lift without surgery",
        "Anyone looking to rebalance facial proportions",
      ],
      fr: [
        "Celles dont les pommettes se sont estompées ou aplaties",
        "Les clientes souhaitant un effet lift subtil sans chirurgie",
        "Toute personne cherchant à rééquilibrer les proportions du visage",
      ],
    },
    whatToExpect: {
      en: "Filler is placed deep along the cheekbone using a cannula technique that minimises bruising, gently lifting and defining the area from within.",
      fr: "Le filler est injecté en profondeur le long de la pommette à l'aide d'une canule, une technique qui limite les ecchymoses, pour rehausser et définir la zone en douceur, de l'intérieur.",
    },
    process: [
      {
        title: { en: "Structural assessment", fr: "Évaluation structurelle" },
        description: {
          en: "We assess your bone structure to plan where lift is needed most.",
          fr: "Nous évaluons votre ossature pour déterminer où le lift est le plus nécessaire.",
        },
      },
      {
        title: { en: "Cannula-guided placement", fr: "Injection guidée à la canule" },
        description: {
          en: "Filler is placed deep at the cheekbone for structural, natural lift.",
          fr: "Le filler est déposé en profondeur au niveau de la pommette pour un lift structurel et naturel.",
        },
      },
      {
        title: { en: "Symmetry review", fr: "Contrôle de la symétrie" },
        description: {
          en: "We compare both sides in natural light before finishing.",
          fr: "Les deux côtés sont comparés en lumière naturelle avant de finaliser.",
        },
      },
    ],
    duration: { en: "45 minutes", fr: "45 minutes" },
    downtime: { en: "Mild swelling or bruising for a few days", fr: "Léger gonflement ou ecchymose pendant quelques jours" },
    resultsTimeline: {
      en: "Lift is visible immediately, with final volume settling over 2–3 weeks.",
      fr: "Le lift est visible immédiatement, le volume définitif s'installant sur 2 à 3 semaines.",
    },
    faqs: [
      {
        question: { en: "Will cheek filler look overdone?", fr: "Le résultat risque-t-il d'être exagéré ?" },
        answer: {
          en: "No — we build volume gradually and review from multiple angles, favouring a lifted, natural result over an overfilled one.",
          fr: "Non — le volume est construit progressivement et vérifié sous plusieurs angles, en privilégiant un résultat rehaussé et naturel plutôt qu'un excès de volume.",
        },
      },
      {
        question: { en: "How long do results last?", fr: "Combien de temps durent les résultats ?" },
        answer: {
          en: "Cheek filler typically lasts 12–18 months depending on the product and your metabolism.",
          fr: "Le comblement des pommettes dure généralement de 12 à 18 mois selon le produit et votre métabolisme.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid pressure or lying on your face for 24 hours",
        "Avoid strenuous exercise and alcohol for 24–48 hours",
        "Use a cold compress if swelling occurs",
        "Avoid facials or massage over the area for 2 weeks",
      ],
      fr: [
        "Évitez toute pression ou de dormir sur le visage pendant 24 heures",
        "Évitez le sport intense et l'alcool pendant 24 à 48 heures",
        "Utilisez une compresse froide en cas de gonflement",
        "Évitez soins du visage et massages sur la zone pendant 2 semaines",
      ],
    },
    relatedSlugs: ["dermal-filler", "chin-jawline", "facial-profiling"],
    priceFrom: 280,
  },
  {
    id: "chin-jawline",
    category: "facial-aesthetics",
    icon: Syringe,
    slug: { en: "chin-jawline", fr: "menton-machoire" },
    name: { en: "Chin & Jawline Filler", fr: "Comblement Menton et Mâchoire" },
    shortDescription: {
      en: "Sharpen the lower face profile with structural, natural-looking definition.",
      fr: "Affinez le profil du bas du visage avec une définition structurelle et naturelle.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Chin and jawline filler adds structure and definition to the lower face, balancing proportions and creating a firmer profile. It's often used to soften the appearance of a receding chin or to sharpen a softened jawline.",
      fr: "Le comblement du menton et de la mâchoire apporte structure et définition au bas du visage, équilibrant les proportions et créant un profil plus ferme. Il est souvent utilisé pour atténuer un menton fuyant ou raffermir une mâchoire adoucie.",
    },
    benefits: {
      en: [
        "Defines and strengthens the jawline",
        "Improves chin projection and facial balance",
        "Creates a firmer, more contoured profile",
        "Can soften the appearance of jowls indirectly",
      ],
      fr: [
        "Définit et renforce la ligne de mâchoire",
        "Améliore la projection du menton et l'équilibre du visage",
        "Crée un profil plus ferme et plus sculpté",
        "Peut atténuer indirectement l'aspect des bajoues",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting a more defined jawline or chin projection",
        "Clients seeking better balance between chin, jaw and cheeks",
        "Anyone wanting a non-surgical alternative to chin augmentation",
      ],
      fr: [
        "Celles souhaitant une ligne de mâchoire ou une projection du menton plus définies",
        "Les clientes recherchant un meilleur équilibre entre menton, mâchoire et pommettes",
        "Toute personne recherchant une alternative non chirurgicale à l'augmentation du menton",
      ],
    },
    whatToExpect: {
      en: "Filler is placed along the jawbone and/or chin point using a structural, layered technique designed to build definition while keeping movement completely natural.",
      fr: "Le filler est injecté le long de la mâchoire et/ou de la pointe du menton selon une technique structurelle et progressive, conçue pour créer de la définition tout en préservant une mobilité parfaitement naturelle.",
    },
    process: [
      {
        title: { en: "Profile assessment", fr: "Évaluation du profil" },
        description: {
          en: "We assess your profile from the side to plan projection and angle.",
          fr: "Votre profil est évalué de côté pour définir projection et angle.",
        },
      },
      {
        title: { en: "Structural injection", fr: "Injection structurelle" },
        description: {
          en: "Filler is layered along the bone to build definition and support.",
          fr: "Le filler est injecté par couches le long de l'os pour créer définition et soutien.",
        },
      },
      {
        title: { en: "Profile review", fr: "Vérification du profil" },
        description: {
          en: "We check the finished profile from the front and side.",
          fr: "Le profil final est vérifié de face et de profil.",
        },
      },
    ],
    duration: { en: "45–60 minutes", fr: "45 à 60 minutes" },
    downtime: { en: "Mild swelling or bruising for a few days", fr: "Léger gonflement ou ecchymose pendant quelques jours" },
    resultsTimeline: {
      en: "Definition is visible immediately, settling fully over 2–3 weeks.",
      fr: "La définition est visible immédiatement et se stabilise pleinement en 2 à 3 semaines.",
    },
    faqs: [
      {
        question: { en: "Is this treatment only for a weak chin?", fr: "Ce traitement concerne-t-il uniquement un menton fuyant ?" },
        answer: {
          en: "Not at all — many clients simply want a sharper, more contoured jawline, regardless of chin projection.",
          fr: "Pas du tout — de nombreuses clientes souhaitent simplement une mâchoire plus définie et sculptée, indépendamment de la projection du menton.",
        },
      },
      {
        question: { en: "How long do results last?", fr: "Combien de temps durent les résultats ?" },
        answer: {
          en: "Structural filler in this area typically lasts 12–18 months.",
          fr: "Le filler structurel dans cette zone dure généralement de 12 à 18 mois.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid pressure on the jaw or chin for 24 hours",
        "Avoid strenuous exercise and alcohol for 24–48 hours",
        "Chew gently and avoid wide yawning for the first day",
        "Apply cold compress if swelling occurs",
      ],
      fr: [
        "Évitez toute pression sur la mâchoire ou le menton pendant 24 heures",
        "Évitez le sport intense et l'alcool pendant 24 à 48 heures",
        "Mâchez doucement et évitez de bâiller largement le premier jour",
        "Appliquez une compresse froide en cas de gonflement",
      ],
    },
    relatedSlugs: ["cheek-filler", "dermal-filler", "facial-profiling"],
    priceFrom: 300,
  },
  {
    id: "nasolabial-filler",
    category: "facial-aesthetics",
    icon: Syringe,
    slug: { en: "nasolabial-filler", fr: "sillons-nasogeniens" },
    name: { en: "Nasolabial Filler", fr: "Comblement des Sillons Nasogéniens" },
    shortDescription: {
      en: "Soften the folds that run from nose to mouth for a smoother profile.",
      fr: "Atténuez les sillons du nez à la bouche pour un profil plus lisse.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Nasolabial folds are a natural part of facial anatomy that can deepen with volume loss. This treatment softens their appearance by restoring support to the surrounding midface, rather than filling the line directly and heavily.",
      fr: "Les sillons nasogéniens font naturellement partie de l'anatomie du visage et peuvent se creuser avec la perte de volume. Ce traitement atténue leur aspect en restaurant le soutien du tiers moyen du visage environnant, plutôt qu'en comblant lourdement le sillon lui-même.",
    },
    benefits: {
      en: [
        "Softens the appearance of nose-to-mouth folds",
        "Restores support to the surrounding midface",
        "Creates a smoother, more even profile",
        "Subtle correction that avoids an overfilled look",
      ],
      fr: [
        "Atténue l'aspect des sillons du nez à la bouche",
        "Restaure le soutien du tiers moyen du visage environnant",
        "Crée un profil plus lisse et harmonieux",
        "Correction subtile évitant un effet de comblement excessif",
      ],
    },
    whoItsFor: {
      en: [
        "Those with noticeable folds from the nose to the corners of the mouth",
        "Clients wanting a softer, more rested midface",
        "Anyone exploring filler for the first time in this area",
      ],
      fr: [
        "Celles présentant des sillons marqués du nez aux coins de la bouche",
        "Les clientes souhaitant un tiers moyen du visage plus reposé",
        "Toute personne découvrant le comblement dans cette zone",
      ],
    },
    whatToExpect: {
      en: "We often treat the surrounding cheek area alongside the fold itself, restoring structural support so the crease softens naturally rather than looking simply 'filled in'.",
      fr: "La zone environnante des pommettes est souvent traitée en complément du sillon lui-même, restaurant un soutien structurel pour que le pli s'atténue naturellement, sans effet de simple « comblement ».",
    },
    process: [
      {
        title: { en: "Fold assessment", fr: "Évaluation du sillon" },
        description: {
          en: "We assess the depth of the fold and surrounding volume loss.",
          fr: "Nous évaluons la profondeur du sillon et la perte de volume environnante.",
        },
      },
      {
        title: { en: "Supportive injection", fr: "Injection de soutien" },
        description: {
          en: "Filler restores support to the midface, softening the fold indirectly.",
          fr: "Le filler restaure le soutien du tiers moyen du visage, atténuant le sillon de façon indirecte.",
        },
      },
      {
        title: { en: "Final check", fr: "Vérification finale" },
        description: {
          en: "We review the softened profile with you in natural light.",
          fr: "Le profil adouci est vérifié avec vous en lumière naturelle.",
        },
      },
    ],
    duration: { en: "30–45 minutes", fr: "30 à 45 minutes" },
    downtime: { en: "Mild swelling or bruising for a few days", fr: "Léger gonflement ou ecchymose pendant quelques jours" },
    resultsTimeline: {
      en: "Softening is visible immediately, settling fully within 2 weeks.",
      fr: "L'atténuation est visible immédiatement et se stabilise pleinement en 2 semaines.",
    },
    faqs: [
      {
        question: { en: "Will the fold disappear completely?", fr: "Le sillon disparaît-il complètement ?" },
        answer: {
          en: "Nasolabial folds are a natural facial feature, so our aim is to soften rather than erase them entirely for a natural result.",
          fr: "Les sillons nasogéniens font partie des traits naturels du visage ; notre objectif est de les atténuer plutôt que de les effacer totalement, pour un résultat naturel.",
        },
      },
      {
        question: { en: "How long do results last?", fr: "Combien de temps dure le résultat ?" },
        answer: {
          en: "Results typically last 9–12 months depending on the product used.",
          fr: "Les résultats durent généralement de 9 à 12 mois selon le produit utilisé.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid touching or applying pressure to the area for 24 hours",
        "Avoid strenuous exercise and alcohol for 24–48 hours",
        "Use a cold compress for any swelling",
        "Avoid facials over the area for 2 weeks",
      ],
      fr: [
        "Évitez de toucher ou d'appuyer sur la zone pendant 24 heures",
        "Évitez le sport intense et l'alcool pendant 24 à 48 heures",
        "Utilisez une compresse froide en cas de gonflement",
        "Évitez les soins du visage sur la zone pendant 2 semaines",
      ],
    },
    relatedSlugs: ["cheek-filler", "marionette-lines", "dermal-filler"],
    priceFrom: 240,
  },
  {
    id: "marionette-lines",
    category: "facial-aesthetics",
    icon: Syringe,
    slug: { en: "marionette-lines", fr: "plis-amertume" },
    name: { en: "Marionette Lines", fr: "Plis d'Amertume" },
    shortDescription: {
      en: "Soften the lines running from the mouth to the chin for a brighter expression.",
      fr: "Atténuez les plis du coin de la bouche au menton pour une expression plus lumineuse.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Marionette lines run from the corners of the mouth towards the chin and can create a tired or downturned appearance. Filler restores support along the jawline and chin to lift and soften these lines naturally.",
      fr: "Les plis d'amertume partent des coins de la bouche vers le menton et peuvent donner une expression fatiguée ou tombante. Le filler restaure le soutien le long de la mâchoire et du menton pour rehausser et atténuer ces plis naturellement.",
    },
    benefits: {
      en: [
        "Softens downturned lines from mouth to chin",
        "Restores support along the jawline and chin",
        "Creates a brighter, less tired expression",
        "Complements jawline and chin contouring",
      ],
      fr: [
        "Atténue les plis tombants de la bouche au menton",
        "Restaure le soutien le long de la mâchoire et du menton",
        "Offre une expression plus lumineuse et moins fatiguée",
        "Complète le contouring de la mâchoire et du menton",
      ],
    },
    whoItsFor: {
      en: [
        "Those with noticeable lines from the mouth corners to the chin",
        "Clients feeling their expression looks 'down' even at rest",
        "Anyone considering chin or jawline filler alongside this area",
      ],
      fr: [
        "Celles présentant des plis marqués des coins de la bouche au menton",
        "Les clientes ayant l'impression d'une expression « tombante » même au repos",
        "Toute personne envisageant un comblement du menton ou de la mâchoire en complément",
      ],
    },
    whatToExpect: {
      en: "Filler is placed to restore structure along the chin and jawline, lifting the corners of the mouth area indirectly for a softer, brighter look.",
      fr: "Le filler est injecté pour restaurer la structure le long du menton et de la mâchoire, rehaussant indirectement les coins de la bouche pour un rendu plus doux et lumineux.",
    },
    process: [
      {
        title: { en: "Expression assessment", fr: "Évaluation de l'expression" },
        description: {
          en: "We assess how the area moves when you speak and smile.",
          fr: "Nous observons le mouvement de la zone lorsque vous parlez et souriez.",
        },
      },
      {
        title: { en: "Supportive injection", fr: "Injection de soutien" },
        description: {
          en: "Filler restores structure to lift the area gently from within.",
          fr: "Le filler restaure la structure pour rehausser la zone en douceur, de l'intérieur.",
        },
      },
      {
        title: { en: "Expression check", fr: "Vérification de l'expression" },
        description: {
          en: "We ask you to smile and speak to confirm natural movement.",
          fr: "Nous vous demandons de sourire et de parler pour confirmer un mouvement naturel.",
        },
      },
    ],
    duration: { en: "30–45 minutes", fr: "30 à 45 minutes" },
    downtime: { en: "Mild swelling or bruising for a few days", fr: "Léger gonflement ou ecchymose pendant quelques jours" },
    resultsTimeline: {
      en: "Results are visible immediately, settling fully within 2 weeks.",
      fr: "Les résultats sont visibles immédiatement et se stabilisent pleinement en 2 semaines.",
    },
    faqs: [
      {
        question: { en: "Is this treatment often combined with others?", fr: "Ce traitement est-il souvent combiné à d'autres ?" },
        answer: {
          en: "Yes — marionette lines are often treated alongside chin or jawline filler for a more balanced result.",
          fr: "Oui — les plis d'amertume sont souvent traités en complément d'un comblement du menton ou de la mâchoire pour un résultat plus harmonieux.",
        },
      },
      {
        question: { en: "How long do results last?", fr: "Combien de temps dure le résultat ?" },
        answer: {
          en: "Results typically last 9–12 months depending on the product used and your individual metabolism.",
          fr: "Les résultats durent généralement de 9 à 12 mois selon le produit utilisé et votre métabolisme.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid touching or applying pressure to the area for 24 hours",
        "Avoid strenuous exercise and alcohol for 24–48 hours",
        "Use a cold compress for any swelling",
        "Avoid facials over the area for 2 weeks",
      ],
      fr: [
        "Évitez de toucher ou d'appuyer sur la zone pendant 24 heures",
        "Évitez le sport intense et l'alcool pendant 24 à 48 heures",
        "Utilisez une compresse froide en cas de gonflement",
        "Évitez les soins du visage sur la zone pendant 2 semaines",
      ],
    },
    relatedSlugs: ["chin-jawline", "nasolabial-filler", "dermal-filler"],
    priceFrom: 240,
  },
  {
    id: "facial-profiling",
    category: "facial-aesthetics",
    icon: Gem,
    slug: { en: "facial-profiling", fr: "profilage-du-visage" },
    name: { en: "Facial Profiling", fr: "Profilage du Visage" },
    shortDescription: {
      en: "A bespoke, whole-face plan that balances proportion rather than treating one area alone.",
      fr: "Un plan sur mesure pour l'ensemble du visage, pensé pour l'équilibre plutôt que pour une zone isolée.",
    },
    heroImage: images.injectableTreatment,
    overview: {
      en: "Facial profiling takes a considered, whole-face view rather than focusing on a single feature. We assess how your cheeks, jawline, chin and lips relate to one another, then design a combined treatment plan that enhances overall harmony and balance.",
      fr: "Le profilage du visage adopte une approche globale plutôt que de se concentrer sur un seul trait. Nous évaluons la relation entre pommettes, mâchoire, menton et lèvres, puis concevons un plan de traitement combiné qui sublime l'harmonie et l'équilibre général du visage.",
    },
    benefits: {
      en: [
        "Considers the whole face rather than a single area",
        "Improves overall harmony and proportion",
        "Combines treatments efficiently into one considered plan",
        "Results build gradually towards a cohesive outcome",
      ],
      fr: [
        "Prend en compte l'ensemble du visage plutôt qu'une seule zone",
        "Améliore l'harmonie et les proportions générales",
        "Combine efficacement plusieurs traitements en un seul plan réfléchi",
        "Des résultats qui se construisent progressivement vers un rendu cohérent",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting a considered plan rather than a single, isolated treatment",
        "Clients exploring several areas of concern at once",
        "Anyone wanting a longer-term, structured approach to their features",
      ],
      fr: [
        "Celles qui souhaitent un plan réfléchi plutôt qu'un traitement isolé",
        "Les clientes qui explorent plusieurs zones à la fois",
        "Toute personne recherchant une approche structurée et à plus long terme de ses traits",
      ],
    },
    whatToExpect: {
      en: "Your first appointment is a dedicated, in-depth consultation. We map your facial proportions together and agree a phased plan — treatments are then delivered over one or more sessions.",
      fr: "Votre premier rendez-vous est une consultation approfondie et dédiée. Nous cartographions ensemble vos proportions faciales et convenons d'un plan par étapes — les traitements sont ensuite réalisés sur une ou plusieurs séances.",
    },
    process: [
      {
        title: { en: "In-depth consultation", fr: "Consultation approfondie" },
        description: {
          en: "We assess proportion, symmetry and priorities across the whole face.",
          fr: "Nous évaluons proportions, symétrie et priorités sur l'ensemble du visage.",
        },
      },
      {
        title: { en: "Phased treatment plan", fr: "Plan de traitement par étapes" },
        description: {
          en: "Treatments are sequenced across one or more visits for a cohesive result.",
          fr: "Les traitements sont planifiés sur une ou plusieurs visites pour un résultat cohérent.",
        },
      },
      {
        title: { en: "Ongoing review", fr: "Suivi régulier" },
        description: {
          en: "We reassess balance at each stage and adjust the plan as needed.",
          fr: "L'équilibre est réévalué à chaque étape et le plan ajusté si nécessaire.",
        },
      },
    ],
    duration: { en: "60–90 minute consultation, treatment time varies", fr: "Consultation de 60 à 90 minutes, durée de traitement variable" },
    downtime: { en: "Varies by treatments included in your plan", fr: "Variable selon les traitements inclus dans votre plan" },
    resultsTimeline: {
      en: "Results build progressively across your phased plan.",
      fr: "Les résultats se construisent progressivement au fil de votre plan par étapes.",
    },
    faqs: [
      {
        question: { en: "Do I need to commit to a full plan?", fr: "Dois-je m'engager pour un plan complet ?" },
        answer: {
          en: "No — your plan is entirely optional and can be adjusted or paused at any stage; the consultation itself carries no obligation.",
          fr: "Non — votre plan est totalement facultatif et peut être ajusté ou suspendu à tout moment ; la consultation elle-même n'engage à rien.",
        },
      },
      {
        question: { en: "How is pricing determined?", fr: "Comment le prix est-il déterminé ?" },
        answer: {
          en: "Pricing depends on the treatments included in your plan and is confirmed clearly before any treatment begins.",
          fr: "Le prix dépend des traitements inclus dans votre plan et est confirmé clairement avant le début de tout traitement.",
        },
      },
    ],
    aftercare: {
      en: [
        "Aftercare follows the guidance for each individual treatment included",
        "Your practitioner will summarise combined aftercare after your visit",
        "Attend review appointments so your plan can be refined",
        "Reach out any time with questions between visits",
      ],
      fr: [
        "Les consignes post-traitement suivent celles de chaque traitement inclus",
        "Votre praticienne vous résume les consignes combinées après votre visite",
        "Assistez aux rendez-vous de suivi pour affiner votre plan",
        "N'hésitez pas à nous contacter entre les visites pour toute question",
      ],
    },
    relatedSlugs: ["dermal-filler", "chin-jawline", "cheek-filler"],
    priceFrom: 350,
  },

  // ---------------------------------------------------------------------
  // SKIN TREATMENTS
  // ---------------------------------------------------------------------
  {
    id: "skin-boosters",
    category: "skin-treatments",
    icon: Droplets,
    slug: { en: "skin-boosters", fr: "boosters-de-peau" },
    name: { en: "Skin Boosters", fr: "Boosters de Peau" },
    shortDescription: {
      en: "Deep, lasting hydration for smoother texture and a natural glow.",
      fr: "Une hydratation profonde et durable pour une texture lissée et un éclat naturel.",
    },
    heroImage: images.maskApplication,
    overview: {
      en: "Skin boosters use micro-droplets of hyaluronic acid placed just beneath the skin's surface to improve hydration, elasticity and texture from within. Unlike dermal filler, they don't add volume — the focus is entirely on skin quality and glow.",
      fr: "Les boosters de peau utilisent des micro-gouttelettes d'acide hyaluronique déposées juste sous la surface de la peau pour améliorer hydratation, élasticité et texture en profondeur. Contrairement au comblement dermique, ils n'ajoutent pas de volume — l'objectif est entièrement centré sur la qualité et l'éclat de la peau.",
    },
    benefits: {
      en: [
        "Deeply hydrates from within the skin",
        "Improves elasticity and bounce",
        "Refines texture and smaller lines",
        "Leaves a natural, healthy-looking glow",
      ],
      fr: [
        "Hydrate en profondeur la peau de l'intérieur",
        "Améliore élasticité et fermeté",
        "Affine la texture et les ridules",
        "Laisse un éclat naturel et une peau visiblement saine",
      ],
    },
    whoItsFor: {
      en: [
        "Those with dry, dehydrated or tired-looking skin",
        "Clients wanting glow without changing facial volume",
        "Anyone starting a longer-term skin quality programme",
      ],
      fr: [
        "Celles ayant une peau sèche, déshydratée ou terne",
        "Les clientes souhaitant de l'éclat sans modifier le volume du visage",
        "Toute personne débutant un programme de qualité de peau à plus long terme",
      ],
    },
    whatToExpect: {
      en: "A series of fine micro-injections deliver hydrating product evenly across the treated area — commonly the face, neck or décolletage. Most clients describe mild discomfort at most.",
      fr: "Une série de micro-injections délivre un produit hydratant de façon homogène sur la zone traitée — souvent le visage, le cou ou le décolleté. La plupart des clientes ne ressentent qu'un inconfort léger, tout au plus.",
    },
    process: [
      {
        title: { en: "Skin assessment", fr: "Évaluation de la peau" },
        description: {
          en: "We assess hydration, texture and elasticity to plan your course.",
          fr: "Nous évaluons hydratation, texture et élasticité pour définir votre programme.",
        },
      },
      {
        title: { en: "Micro-injection", fr: "Micro-injection" },
        description: {
          en: "Fine droplets are placed evenly across the treatment area.",
          fr: "De fines gouttelettes sont réparties uniformément sur la zone de traitement.",
        },
      },
      {
        title: { en: "Course planning", fr: "Planification du programme" },
        description: {
          en: "We recommend a course interval for the best cumulative result.",
          fr: "Nous recommandons un intervalle de séances pour un résultat cumulatif optimal.",
        },
      },
    ],
    duration: { en: "30 minutes", fr: "30 minutes" },
    downtime: { en: "Minimal — small bumps settle within 24–48 hours", fr: "Minime — petites papules résorbées en 24 à 48 heures" },
    resultsTimeline: {
      en: "Glow builds after each session; a course of 2–3 treatments gives the fullest result.",
      fr: "L'éclat se développe après chaque séance ; un programme de 2 à 3 séances offre le résultat le plus complet.",
    },
    faqs: [
      {
        question: { en: "How many treatments will I need?", fr: "Combien de séances sont nécessaires ?" },
        answer: {
          en: "Most clients see the best results from a short course of 2–3 sessions, spaced a few weeks apart, followed by periodic maintenance.",
          fr: "La plupart des clientes obtiennent les meilleurs résultats avec un programme court de 2 à 3 séances espacées de quelques semaines, suivi d'un entretien périodique.",
        },
      },
      {
        question: { en: "Is this the same as dermal filler?", fr: "Est-ce la même chose qu'un comblement dermique ?" },
        answer: {
          en: "No — skin boosters focus on hydration and skin quality rather than adding volume or contour.",
          fr: "Non — les boosters de peau se concentrent sur l'hydratation et la qualité de la peau, sans ajouter de volume ni de contour.",
        },
      },
    ],
    aftercare: {
      en: [
        "Small bumps at injection points are normal and settle within a day or two",
        "Avoid make-up for 12 hours after treatment",
        "Keep skin well hydrated with a gentle moisturiser",
        "Avoid saunas and strenuous exercise for 24 hours",
      ],
      fr: [
        "De petites papules aux points d'injection sont normales et disparaissent en un à deux jours",
        "Évitez le maquillage pendant 12 heures après le soin",
        "Maintenez une bonne hydratation de la peau avec une crème douce",
        "Évitez sauna et sport intense pendant 24 heures",
      ],
    },
    relatedSlugs: ["hydration-treatments", "microneedling", "skin-rejuvenation"],
    priceFrom: 180,
  },
  {
    id: "microneedling",
    category: "skin-treatments",
    icon: Sparkles,
    slug: { en: "microneedling", fr: "micro-aiguilletage" },
    name: { en: "Microneedling", fr: "Micro-Aiguilletage" },
    shortDescription: {
      en: "Support your skin's natural collagen production for a smoother, more even texture.",
      fr: "Stimulez la production naturelle de collagène pour une texture plus lisse et uniforme.",
    },
    heroImage: images.dermaplaningTreatment,
    overview: {
      en: "Microneedling uses fine, sterile needles to create controlled micro-channels in the skin, encouraging your body's own collagen and elastin production. It's a versatile treatment for texture, fine lines and the appearance of acne scarring.",
      fr: "Le micro-aiguilletage utilise de fines aiguilles stériles pour créer des micro-canaux contrôlés dans la peau, stimulant la production naturelle de collagène et d'élastine. C'est un traitement polyvalent pour la texture, les ridules et l'aspect des cicatrices d'acné.",
    },
    benefits: {
      en: [
        "Supports natural collagen and elastin production",
        "Refines texture and the appearance of pores",
        "Softens fine lines and acne scarring",
        "Suitable for face, neck and décolletage",
      ],
      fr: [
        "Stimule la production naturelle de collagène et d'élastine",
        "Affine la texture et l'aspect des pores",
        "Atténue ridules et cicatrices d'acné",
        "Adapté au visage, au cou et au décolleté",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting to improve overall skin texture",
        "Clients with mild acne scarring or enlarged pores",
        "Anyone wanting a treatment that supports skin over time",
      ],
      fr: [
        "Celles souhaitant améliorer la texture générale de la peau",
        "Les clientes présentant des cicatrices d'acné légères ou des pores dilatés",
        "Toute personne recherchant un traitement qui accompagne la peau dans la durée",
      ],
    },
    whatToExpect: {
      en: "A numbing cream is applied before a sterile device is passed over the skin in careful, even passes. Skin appears flushed afterwards, similar to mild sunburn, and settles within a day or two.",
      fr: "Une crème anesthésiante est appliquée avant le passage d'un appareil stérile sur la peau, en mouvements réguliers et précis. La peau apparaît rosée après le soin, comme un léger coup de soleil, et s'atténue en un à deux jours.",
    },
    process: [
      {
        title: { en: "Numbing", fr: "Anesthésie" },
        description: {
          en: "A topical numbing cream is applied for comfort before treatment.",
          fr: "Une crème anesthésiante topique est appliquée pour votre confort avant le soin.",
        },
      },
      {
        title: { en: "Microneedling pass", fr: "Passage du micro-aiguilletage" },
        description: {
          en: "The device is passed evenly across the treatment area.",
          fr: "L'appareil est passé uniformément sur la zone de traitement.",
        },
      },
      {
        title: { en: "Calming serum", fr: "Sérum apaisant" },
        description: {
          en: "A soothing serum is applied to support recovery immediately after.",
          fr: "Un sérum apaisant est appliqué immédiatement après pour accompagner la récupération.",
        },
      },
    ],
    duration: { en: "45–60 minutes", fr: "45 à 60 minutes" },
    downtime: { en: "Redness for 24–72 hours, similar to mild sunburn", fr: "Rougeur pendant 24 à 72 heures, semblable à un léger coup de soleil" },
    resultsTimeline: {
      en: "Texture improves gradually over 4–6 weeks per session; a course gives the best cumulative result.",
      fr: "La texture s'améliore progressivement sur 4 à 6 semaines par séance ; un programme offre le meilleur résultat cumulatif.",
    },
    faqs: [
      {
        question: { en: "How many treatments will I need?", fr: "Combien de séances sont nécessaires ?" },
        answer: {
          en: "A course of 3–6 sessions, spaced 4–6 weeks apart, is typically recommended depending on your skin goals.",
          fr: "Un programme de 3 à 6 séances, espacées de 4 à 6 semaines, est généralement recommandé selon vos objectifs.",
        },
      },
      {
        question: { en: "Is microneedling painful?", fr: "Le micro-aiguilletage est-il douloureux ?" },
        answer: {
          en: "A numbing cream is applied beforehand, so most clients find the treatment very manageable.",
          fr: "Une crème anesthésiante est appliquée au préalable, rendant le soin très bien toléré par la plupart des clientes.",
        },
      },
    ],
    aftercare: {
      en: [
        "Avoid make-up for 24 hours after treatment",
        "Use SPF daily and avoid direct sun exposure while skin heals",
        "Avoid active ingredients like retinol or acids for a few days",
        "Keep skin hydrated with a gentle, fragrance-free moisturiser",
      ],
      fr: [
        "Évitez le maquillage pendant 24 heures après le soin",
        "Utilisez une SPF quotidienne et évitez l'exposition solaire directe pendant la cicatrisation",
        "Évitez rétinol et acides actifs pendant quelques jours",
        "Maintenez l'hydratation avec une crème douce et sans parfum",
      ],
    },
    relatedSlugs: ["chemical-peels", "skin-boosters", "acne-treatments"],
    priceFrom: 160,
  },
  {
    id: "chemical-peels",
    category: "skin-treatments",
    icon: Sun,
    slug: { en: "chemical-peels", fr: "peelings-chimiques" },
    name: { en: "Chemical Peels", fr: "Peelings Chimiques" },
    shortDescription: {
      en: "Reveal brighter, more even-toned skin through gentle, controlled exfoliation.",
      fr: "Révélez une peau plus lumineuse et unifiée grâce à une exfoliation douce et contrôlée.",
    },
    heroImage: images.practitionerWithClient,
    overview: {
      en: "Chemical peels use a carefully selected solution to exfoliate the outer layers of skin, encouraging renewal and revealing a brighter, smoother complexion beneath. Strength and choice of peel is matched to your skin type and concerns during consultation.",
      fr: "Les peelings chimiques utilisent une solution soigneusement sélectionnée pour exfolier les couches superficielles de la peau, favorisant son renouvellement et révélant un teint plus lumineux et lisse. La force et le choix du peeling sont adaptés à votre type de peau et à vos besoins lors de la consultation.",
    },
    benefits: {
      en: [
        "Brightens and evens out skin tone",
        "Improves rough texture and dullness",
        "Can help reduce the appearance of pigmentation",
        "Supports clearer skin for acne-prone complexions",
      ],
      fr: [
        "Illumine et unifie le teint",
        "Améliore texture rugueuse et teint terne",
        "Peut aider à réduire l'aspect de la pigmentation",
        "Favorise une peau plus nette pour les peaux à tendance acnéique",
      ],
    },
    whoItsFor: {
      en: [
        "Those with dull, uneven or textured skin",
        "Clients with mild pigmentation or sun damage",
        "Anyone wanting a supportive treatment for acne-prone skin",
      ],
      fr: [
        "Celles ayant une peau terne, irrégulière ou texturée",
        "Les clientes présentant une pigmentation légère ou des dommages solaires",
        "Toute personne recherchant un traitement adapté aux peaux à tendance acnéique",
      ],
    },
    whatToExpect: {
      en: "Skin suitability depends on skin type and is always confirmed during consultation. The peel solution is applied in controlled layers, left for a measured time, then neutralised — most clients feel a warming or tingling sensation.",
      fr: "L'adéquation du soin dépend du type de peau et est toujours confirmée en consultation. La solution est appliquée par couches contrôlées, laissée pendant un temps mesuré, puis neutralisée — la plupart des clientes ressentent une sensation de chaleur ou de picotement.",
    },
    process: [
      {
        title: { en: "Skin type assessment", fr: "Évaluation du type de peau" },
        description: {
          en: "We confirm suitability and select the right peel strength for you.",
          fr: "Nous confirmons l'adéquation et sélectionnons la force de peeling adaptée.",
        },
      },
      {
        title: { en: "Controlled application", fr: "Application contrôlée" },
        description: {
          en: "The solution is applied evenly in layers and timed precisely.",
          fr: "La solution est appliquée uniformément en couches, avec un temps de pose précis.",
        },
      },
      {
        title: { en: "Neutralising & soothing", fr: "Neutralisation et apaisement" },
        description: {
          en: "The peel is neutralised and a calming, hydrating product applied.",
          fr: "Le peeling est neutralisé et un produit apaisant et hydratant est appliqué.",
        },
      },
    ],
    duration: { en: "30–45 minutes", fr: "30 à 45 minutes" },
    downtime: { en: "Mild flaking or peeling for 3–7 days depending on strength", fr: "Légère desquamation pendant 3 à 7 jours selon l'intensité" },
    resultsTimeline: {
      en: "Brighter, smoother skin is typically visible within a week as peeling completes.",
      fr: "Une peau plus lumineuse et lisse est généralement visible en une semaine, une fois la desquamation terminée.",
    },
    faqs: [
      {
        question: { en: "Will my skin visibly peel?", fr: "Ma peau va-t-elle visiblement peler ?" },
        answer: {
          en: "This depends on the strength of peel chosen for you — lighter peels cause minimal visible flaking, while deeper peels involve more noticeable peeling over several days.",
          fr: "Cela dépend de l'intensité du peeling choisi — les peelings légers entraînent une desquamation minime, tandis que les peelings plus profonds impliquent une desquamation plus visible sur plusieurs jours.",
        },
      },
      {
        question: { en: "Is this treatment suitable for all skin types?", fr: "Ce traitement convient-il à tous les types de peau ?" },
        answer: {
          en: "Suitability depends on your individual skin type and concerns, which is why every peel is preceded by a full skin consultation.",
          fr: "L'adéquation dépend de votre type de peau et de vos besoins, c'est pourquoi chaque peeling est précédé d'une consultation complète.",
        },
      },
    ],
    aftercare: {
      en: [
        "Use SPF daily and avoid direct sun exposure while healing",
        "Do not pick or peel flaking skin manually",
        "Avoid active ingredients like retinol for the following week",
        "Keep skin gently hydrated throughout the healing process",
      ],
      fr: [
        "Utilisez une SPF quotidienne et évitez l'exposition solaire directe pendant la cicatrisation",
        "Ne tirez pas sur les peaux qui desquament",
        "Évitez le rétinol et autres actifs la semaine suivante",
        "Maintenez une hydratation douce tout au long de la cicatrisation",
      ],
    },
    relatedSlugs: ["pigmentation-treatments", "microneedling", "acne-treatments"],
    priceFrom: 120,
  },
  {
    id: "skin-rejuvenation",
    category: "skin-treatments",
    icon: Sparkles,
    slug: { en: "skin-rejuvenation", fr: "rajeunissement-de-la-peau" },
    name: { en: "Skin Rejuvenation", fr: "Rajeunissement de la Peau" },
    shortDescription: {
      en: "A tailored programme that addresses tone, texture and radiance together.",
      fr: "Un programme sur mesure pour agir sur teint, texture et éclat à la fois.",
    },
    heroImage: images.naturalSkinPortrait,
    overview: {
      en: "Skin rejuvenation combines complementary treatments — from skin boosters to microneedling and peels — into a considered programme designed around your skin's specific needs, rather than a single one-off session.",
      fr: "Le rajeunissement de la peau associe des traitements complémentaires — boosters de peau, micro-aiguilletage, peelings — au sein d'un programme réfléchi, conçu selon les besoins spécifiques de votre peau plutôt qu'une séance isolée.",
    },
    benefits: {
      en: [
        "Addresses tone, texture and radiance together",
        "Programme designed entirely around your skin's needs",
        "Combines treatments efficiently for cumulative results",
        "Supported by a clear, structured skin consultation",
      ],
      fr: [
        "Agit à la fois sur le teint, la texture et l'éclat",
        "Programme entièrement conçu selon les besoins de votre peau",
        "Combine efficacement les traitements pour des résultats cumulatifs",
        "Accompagné d'une consultation de peau claire et structurée",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting a broader improvement in overall skin quality",
        "Clients unsure which single treatment is right for them",
        "Anyone ready to commit to a structured, multi-session programme",
      ],
      fr: [
        "Celles recherchant une amélioration globale de la qualité de peau",
        "Les clientes hésitant sur le traitement le plus adapté",
        "Toute personne prête à s'engager dans un programme structuré sur plusieurs séances",
      ],
    },
    whatToExpect: {
      en: "Your programme begins with an in-depth skin consultation, from which we recommend a sequence of complementary treatments and realistic timeframes for results.",
      fr: "Votre programme débute par une consultation de peau approfondie, à l'issue de laquelle nous recommandons une séquence de traitements complémentaires et des délais réalistes pour les résultats.",
    },
    process: [
      {
        title: { en: "Skin consultation", fr: "Consultation de peau" },
        description: {
          en: "We assess tone, texture, hydration and any specific concerns.",
          fr: "Nous évaluons teint, texture, hydratation et besoins spécifiques.",
        },
      },
      {
        title: { en: "Programme design", fr: "Conception du programme" },
        description: {
          en: "We recommend a sequence of treatments matched to your goals.",
          fr: "Nous recommandons une séquence de traitements adaptée à vos objectifs.",
        },
      },
      {
        title: { en: "Progress reviews", fr: "Bilans d'évolution" },
        description: {
          en: "We reassess your skin between sessions and adjust as needed.",
          fr: "Nous réévaluons votre peau entre les séances et ajustons si nécessaire.",
        },
      },
    ],
    duration: { en: "Varies by programme; consultation is 45 minutes", fr: "Variable selon le programme ; consultation de 45 minutes" },
    downtime: { en: "Varies by treatments included", fr: "Variable selon les traitements inclus" },
    resultsTimeline: {
      en: "Most programmes show visible improvement over 6–12 weeks.",
      fr: "La plupart des programmes montrent une amélioration visible sur 6 à 12 semaines.",
    },
    faqs: [
      {
        question: { en: "How many treatments will I need?", fr: "Combien de séances sont nécessaires ?" },
        answer: {
          en: "This depends entirely on your skin and goals, and is confirmed clearly during your initial consultation.",
          fr: "Cela dépend entièrement de votre peau et de vos objectifs, et est confirmé clairement lors de la consultation initiale.",
        },
      },
      {
        question: { en: "Can I start with just one treatment?", fr: "Puis-je commencer par un seul traitement ?" },
        answer: {
          en: "Yes — a programme is always optional. Many clients begin with a single treatment before deciding on a fuller plan.",
          fr: "Oui — un programme reste toujours facultatif. De nombreuses clientes commencent par un seul soin avant de décider d'un plan plus complet.",
        },
      },
    ],
    aftercare: {
      en: [
        "Aftercare follows the guidance for each treatment included in your programme",
        "Use SPF daily throughout your programme",
        "Keep skin consistently hydrated between sessions",
        "Attend progress reviews so your plan can be refined",
      ],
      fr: [
        "Les consignes suivent celles de chaque traitement inclus dans votre programme",
        "Utilisez une SPF quotidienne tout au long du programme",
        "Maintenez une hydratation constante entre les séances",
        "Assistez aux bilans d'évolution pour affiner votre plan",
      ],
    },
    relatedSlugs: ["skin-boosters", "microneedling", "hydration-treatments"],
    priceFrom: 190,
  },
  {
    id: "acne-treatments",
    category: "skin-treatments",
    icon: Leaf,
    slug: { en: "acne-treatments", fr: "traitements-acne" },
    name: { en: "Acne Treatments", fr: "Traitements de l'Acné" },
    shortDescription: {
      en: "A calm, considered approach to breakout-prone and congested skin.",
      fr: "Une approche douce et réfléchie pour les peaux à tendance acnéique et congestionnée.",
    },
    heroImage: images.dermaplaningTreatment,
    overview: {
      en: "Our approach to acne-prone skin combines gentle, clinic-based treatments with realistic guidance on daily skincare. We focus on calming active breakouts and supporting clearer skin over time, without harsh or aggressive intervention.",
      fr: "Notre approche des peaux à tendance acnéique associe des soins doux en clinique à des conseils réalistes pour la routine quotidienne. Nous privilégions l'apaisement des poussées actives et l'accompagnement vers une peau plus nette dans la durée, sans intervention agressive.",
    },
    benefits: {
      en: [
        "Calms active breakouts and congestion",
        "Supports clearer skin over time",
        "Improves the appearance of post-acne marks",
        "Paired with realistic, sustainable skincare guidance",
      ],
      fr: [
        "Apaise les poussées actives et la congestion",
        "Favorise une peau plus nette dans la durée",
        "Améliore l'aspect des marques post-acné",
        "Accompagné de conseils skincare réalistes et durables",
      ],
    },
    whoItsFor: {
      en: [
        "Those experiencing ongoing breakouts or congestion",
        "Clients wanting a gentle, non-aggressive approach",
        "Anyone also concerned about marks left by previous breakouts",
      ],
      fr: [
        "Celles connaissant des poussées ou une congestion persistantes",
        "Les clientes recherchant une approche douce et non agressive",
        "Toute personne préoccupée par les marques laissées par d'anciennes poussées",
      ],
    },
    whatToExpect: {
      en: "We begin with a thorough skin consultation to understand your history and triggers, then recommend a calm, realistic combination of in-clinic treatment and home care.",
      fr: "Nous débutons par une consultation de peau approfondie pour comprendre votre historique et vos facteurs déclenchants, puis recommandons une combinaison douce et réaliste de soins en clinique et à domicile.",
    },
    process: [
      {
        title: { en: "Skin history review", fr: "Historique de la peau" },
        description: {
          en: "We discuss triggers, history and any previous treatments tried.",
          fr: "Nous échangeons sur les facteurs déclenchants, l'historique et les traitements déjà essayés.",
        },
      },
      {
        title: { en: "Calming treatment", fr: "Soin apaisant" },
        description: {
          en: "A gentle, targeted treatment is used to calm active congestion.",
          fr: "Un soin doux et ciblé est utilisé pour apaiser la congestion active.",
        },
      },
      {
        title: { en: "Home care plan", fr: "Plan de soins à domicile" },
        description: {
          en: "We recommend a simple, sustainable routine to support results.",
          fr: "Nous recommandons une routine simple et durable pour soutenir les résultats.",
        },
      },
    ],
    duration: { en: "45 minutes", fr: "45 minutes" },
    downtime: { en: "Minimal, depending on treatment chosen", fr: "Minime, selon le traitement choisi" },
    resultsTimeline: {
      en: "Calmer skin is typically noticeable within 2–4 weeks, with continued improvement over a course.",
      fr: "Une peau apaisée est généralement perceptible en 2 à 4 semaines, avec une amélioration continue sur le programme.",
    },
    faqs: [
      {
        question: { en: "Will you prescribe medication?", fr: "Prescrivez-vous des médicaments ?" },
        answer: {
          en: "Our treatments are cosmetic and supportive; if your skin needs medical or prescription treatment, we'll always recommend you also see your GP or dermatologist.",
          fr: "Nos soins sont esthétiques et de soutien ; si votre peau nécessite un traitement médical ou une prescription, nous vous recommanderons toujours de consulter également votre médecin ou dermatologue.",
        },
      },
      {
        question: { en: "How many treatments will I need?", fr: "Combien de séances sont nécessaires ?" },
        answer: {
          en: "This varies by individual — we'll suggest a realistic course length once we understand your skin during consultation.",
          fr: "Cela varie selon chaque personne — nous proposons une durée de programme réaliste après avoir évalué votre peau en consultation.",
        },
      },
    ],
    aftercare: {
      en: [
        "Follow the simple home care routine recommended for your skin",
        "Avoid picking or touching congested areas",
        "Use SPF daily, even with active breakouts",
        "Update us on any changes so your plan can be adjusted",
      ],
      fr: [
        "Suivez la routine simple recommandée pour votre peau",
        "Évitez de toucher ou de manipuler les zones congestionnées",
        "Utilisez une SPF quotidienne, même en cas de poussées actives",
        "Tenez-nous informées de toute évolution pour ajuster votre plan",
      ],
    },
    relatedSlugs: ["chemical-peels", "microneedling", "pigmentation-treatments"],
    priceFrom: 140,
  },
  {
    id: "pigmentation-treatments",
    category: "skin-treatments",
    icon: Sun,
    slug: { en: "pigmentation-treatments", fr: "traitements-pigmentation" },
    name: { en: "Pigmentation Treatments", fr: "Traitements de la Pigmentation" },
    shortDescription: {
      en: "Target uneven tone and sun-related marks for a brighter, more balanced complexion.",
      fr: "Ciblez le teint irrégulier et les marques liées au soleil pour un teint plus lumineux et unifié.",
    },
    heroImage: images.practitionerWithClient,
    overview: {
      en: "Pigmentation can develop from sun exposure, hormonal changes or previous breakouts. We assess the type and depth of your pigmentation before recommending a treatment approach — often a combination of in-clinic care and daily SPF discipline.",
      fr: "La pigmentation peut apparaître suite à une exposition solaire, des changements hormonaux ou d'anciennes poussées. Nous évaluons le type et la profondeur de votre pigmentation avant de recommander une approche — souvent une combinaison de soins en clinique et d'une protection solaire quotidienne rigoureuse.",
    },
    benefits: {
      en: [
        "Targets uneven tone and visible sun damage",
        "Brightens overall complexion",
        "Approach tailored to your pigmentation type",
        "Paired with sun-protection guidance for lasting results",
      ],
      fr: [
        "Cible le teint irrégulier et les dommages solaires visibles",
        "Illumine le teint général",
        "Approche adaptée au type de pigmentation",
        "Accompagné de conseils de protection solaire pour des résultats durables",
      ],
    },
    whoItsFor: {
      en: [
        "Those with sun spots, melasma or post-inflammatory marks",
        "Clients wanting a more even, brighter complexion",
        "Anyone ready to commit to daily SPF alongside treatment",
      ],
      fr: [
        "Celles présentant taches solaires, mélasma ou marques post-inflammatoires",
        "Les clientes recherchant un teint plus uniforme et lumineux",
        "Toute personne prête à s'engager à une SPF quotidienne en complément du soin",
      ],
    },
    whatToExpect: {
      en: "Following an assessment of your pigmentation type, we recommend a suitable treatment — often chemical peels or supportive skin treatments — alongside a home skincare and SPF routine.",
      fr: "Après évaluation du type de pigmentation, nous recommandons un traitement adapté — souvent un peeling chimique ou un soin de peau complémentaire — accompagné d'une routine skincare et SPF à domicile.",
    },
    process: [
      {
        title: { en: "Pigmentation assessment", fr: "Évaluation de la pigmentation" },
        description: {
          en: "We assess type, depth and likely cause of your pigmentation.",
          fr: "Nous évaluons le type, la profondeur et la cause probable de la pigmentation.",
        },
      },
      {
        title: { en: "Targeted treatment", fr: "Traitement ciblé" },
        description: {
          en: "A suitable treatment is delivered to support tone and brightness.",
          fr: "Un traitement adapté est réalisé pour soutenir teint et luminosité.",
        },
      },
      {
        title: { en: "SPF & home care plan", fr: "Plan SPF et soins à domicile" },
        description: {
          en: "We agree a daily sun-protection routine essential to lasting results.",
          fr: "Nous convenons d'une routine de protection solaire quotidienne, essentielle pour des résultats durables.",
        },
      },
    ],
    duration: { en: "30–45 minutes", fr: "30 à 45 minutes" },
    downtime: { en: "Varies by treatment chosen", fr: "Variable selon le traitement choisi" },
    resultsTimeline: {
      en: "Gradual brightening is typically visible over several weeks and treatments.",
      fr: "Une amélioration progressive du teint est généralement visible sur plusieurs semaines et séances.",
    },
    faqs: [
      {
        question: { en: "Can pigmentation be fully removed?", fr: "La pigmentation peut-elle disparaître totalement ?" },
        answer: {
          en: "Results vary by individual and pigmentation type — our aim is a visible, realistic improvement rather than a guaranteed complete removal.",
          fr: "Les résultats varient selon la personne et le type de pigmentation — notre objectif est une amélioration visible et réaliste, sans garantie de disparition totale.",
        },
      },
      {
        question: { en: "Why is SPF so important here?", fr: "Pourquoi la SPF est-elle si importante ?" },
        answer: {
          en: "Pigmentation is highly reactive to UV exposure, so daily SPF is essential to protect your results and prevent recurrence.",
          fr: "La pigmentation réagit fortement aux UV ; une SPF quotidienne est donc essentielle pour protéger vos résultats et éviter une récidive.",
        },
      },
    ],
    aftercare: {
      en: [
        "Wear SPF 30–50 daily without exception",
        "Avoid direct sun exposure while skin recovers",
        "Avoid picking at any flaking or treated areas",
        "Maintain your recommended home skincare routine consistently",
      ],
      fr: [
        "Portez une SPF 30 à 50 quotidiennement, sans exception",
        "Évitez l'exposition solaire directe pendant la récupération",
        "Ne tirez pas sur les peaux qui desquament",
        "Maintenez votre routine skincare recommandée avec constance",
      ],
    },
    relatedSlugs: ["chemical-peels", "skin-rejuvenation", "hydration-treatments"],
    priceFrom: 150,
  },
  {
    id: "hydration-treatments",
    category: "skin-treatments",
    icon: Droplets,
    slug: { en: "hydration-treatments", fr: "traitements-hydratants" },
    name: { en: "Hydration Treatments", fr: "Traitements Hydratants" },
    shortDescription: {
      en: "Restore comfort, softness and a healthy glow to dry or tired-looking skin.",
      fr: "Restaurez confort, douceur et éclat naturel à une peau sèche ou terne.",
    },
    heroImage: images.maskApplication,
    overview: {
      en: "Our hydration treatments combine deeply nourishing, clinic-grade formulas with soothing application techniques to restore comfort and radiance to dry, tired or dehydrated skin — a gentle option for those newer to in-clinic skin treatments.",
      fr: "Nos traitements hydratants associent des formules nourrissantes de qualité clinique à des techniques d'application apaisantes, pour restaurer confort et éclat à une peau sèche, terne ou déshydratée — une option douce, idéale pour découvrir les soins en clinique.",
    },
    benefits: {
      en: [
        "Restores comfort to dry or dehydrated skin",
        "Improves softness and a healthy-looking glow",
        "Gentle, relaxing treatment experience",
        "A supportive first step into professional skin treatments",
      ],
      fr: [
        "Restaure le confort d'une peau sèche ou déshydratée",
        "Améliore douceur et éclat naturel",
        "Une expérience de soin douce et relaxante",
        "Une première étape idéale vers les soins professionnels",
      ],
    },
    whoItsFor: {
      en: [
        "Those with dry, dull or dehydrated skin",
        "Clients wanting a gentle, relaxing introduction to skin treatments",
        "Anyone wanting a refresh before a special occasion",
      ],
      fr: [
        "Celles ayant une peau sèche, terne ou déshydratée",
        "Les clientes recherchant une introduction douce et relaxante aux soins de la peau",
        "Toute personne souhaitant un coup d'éclat avant un événement",
      ],
    },
    whatToExpect: {
      en: "A nourishing mask and serum combination is applied with a relaxing facial massage, leaving skin visibly plumper, softer and more comfortable immediately.",
      fr: "Un masque nourrissant associé à un sérum est appliqué avec un massage du visage relaxant, laissant la peau visiblement plus rebondie, douce et confortable dès la fin du soin.",
    },
    process: [
      {
        title: { en: "Cleanse & assess", fr: "Nettoyage et évaluation" },
        description: {
          en: "Skin is cleansed and assessed to select the right formula for you.",
          fr: "La peau est nettoyée et évaluée pour sélectionner la formule adaptée.",
        },
      },
      {
        title: { en: "Nourishing application", fr: "Application nourrissante" },
        description: {
          en: "A hydrating mask and serum are applied with a relaxing massage.",
          fr: "Un masque hydratant et un sérum sont appliqués avec un massage relaxant.",
        },
      },
      {
        title: { en: "Seal & protect", fr: "Scellement et protection" },
        description: {
          en: "A final layer locks in hydration and leaves skin comfortable.",
          fr: "Une dernière couche scelle l'hydratation et laisse la peau confortable.",
        },
      },
    ],
    duration: { en: "45 minutes", fr: "45 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Skin feels visibly softer and more comfortable immediately after treatment.",
      fr: "La peau est visiblement plus douce et confortable dès la fin du soin.",
    },
    faqs: [
      {
        question: { en: "Is this suitable before an event?", fr: "Ce soin convient-il avant un événement ?" },
        answer: {
          en: "Yes — it's a popular choice for a comfortable, visible refresh with no downtime before a special occasion.",
          fr: "Oui — c'est un soin très apprécié pour un coup d'éclat visible et sans éviction sociale avant un événement.",
        },
      },
      {
        question: { en: "How often should I repeat this treatment?", fr: "À quelle fréquence renouveler ce soin ?" },
        answer: {
          en: "Many clients enjoy this treatment monthly as part of an ongoing skincare routine.",
          fr: "De nombreuses clientes apprécient ce soin mensuellement, dans le cadre d'une routine skincare régulière.",
        },
      },
    ],
    aftercare: {
      en: [
        "Continue using a gentle, hydrating moisturiser at home",
        "Drink plenty of water to support skin hydration",
        "Avoid harsh active ingredients for 24 hours",
        "Wear SPF daily to protect your refreshed skin",
      ],
      fr: [
        "Poursuivez avec une crème hydratante douce à domicile",
        "Buvez suffisamment d'eau pour soutenir l'hydratation de la peau",
        "Évitez les actifs agressifs pendant 24 heures",
        "Portez une SPF quotidienne pour protéger votre peau ravivée",
      ],
    },
    relatedSlugs: ["skin-boosters", "skin-rejuvenation", "pigmentation-treatments"],
    priceFrom: 130,
  },

  // ---------------------------------------------------------------------
  // WELLNESS & INJECTIONS
  // ---------------------------------------------------------------------
  {
    id: "vitamin-b12-injections",
    category: "wellness-injections",
    icon: HeartPulse,
    slug: { en: "vitamin-b12-injections", fr: "injections-vitamine-b12" },
    name: { en: "Vitamin B12 Injections", fr: "Injections de Vitamine B12" },
    shortDescription: {
      en: "A quick, targeted top-up to support energy and everyday wellbeing.",
      fr: "Un complément rapide et ciblé pour soutenir énergie et bien-être au quotidien.",
    },
    heroImage: images.vitaminsInCup,
    overview: {
      en: "Vitamin B12 plays a role in energy metabolism and general wellbeing. This quick injectable top-up is popular with clients wanting a simple, targeted addition to their wellness routine — always discussed within the context of your broader health during consultation.",
      fr: "La vitamine B12 joue un rôle dans le métabolisme énergétique et le bien-être général. Ce complément injectable rapide est apprécié des clientes souhaitant un ajout simple et ciblé à leur routine bien-être — toujours discuté dans le contexte de votre santé globale en consultation.",
    },
    benefits: {
      en: [
        "Quick, targeted top-up to vitamin B12 levels",
        "May support energy and general wellbeing",
        "Simple addition to an existing wellness routine",
        "Fast appointment with no downtime",
      ],
      fr: [
        "Complément rapide et ciblé du taux de vitamine B12",
        "Peut soutenir l'énergie et le bien-être général",
        "Ajout simple à une routine bien-être existante",
        "Rendez-vous rapide, sans éviction",
      ],
    },
    whoItsFor: {
      en: [
        "Those wanting a simple wellness top-up alongside a balanced diet",
        "Clients with a demonstrated interest in vitamin support",
        "Anyone with relevant history discussed and confirmed at consultation",
      ],
      fr: [
        "Celles souhaitant un complément bien-être simple, en parallèle d'une alimentation équilibrée",
        "Les clientes intéressées par un soutien vitaminique",
        "Toute personne dont l'historique pertinent est discuté et confirmé en consultation",
      ],
    },
    whatToExpect: {
      en: "A brief health discussion precedes every appointment. The injection itself takes moments, with no preparation or downtime required afterwards.",
      fr: "Un bref échange sur votre santé précède chaque rendez-vous. L'injection elle-même ne prend que quelques instants, sans préparation ni éviction nécessaire après le soin.",
    },
    process: [
      {
        title: { en: "Health check-in", fr: "Point santé" },
        description: {
          en: "We discuss your general wellbeing and confirm suitability.",
          fr: "Nous échangeons sur votre bien-être général et confirmons l'adéquation du soin.",
        },
      },
      {
        title: { en: "Quick injection", fr: "Injection rapide" },
        description: {
          en: "The injection is administered quickly with minimal discomfort.",
          fr: "L'injection est réalisée rapidement, avec un inconfort minime.",
        },
      },
      {
        title: { en: "On your way", fr: "Départ immédiat" },
        description: {
          en: "There's no downtime — you're free to continue your day right away.",
          fr: "Aucune éviction n'est nécessaire — vous pouvez reprendre vos activités immédiatement.",
        },
      },
    ],
    duration: { en: "15 minutes", fr: "15 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Any effects are individual and typically noticed within a few days, if at all.",
      fr: "Les effets varient selon les personnes et sont généralement perceptibles en quelques jours, le cas échéant.",
    },
    faqs: [
      {
        question: { en: "Who is this suitable for?", fr: "À qui ce soin s'adresse-t-il ?" },
        answer: {
          en: "Suitability is confirmed individually during a brief health discussion at your appointment.",
          fr: "L'adéquation est confirmée individuellement lors d'un bref échange santé à votre rendez-vous.",
        },
      },
      {
        question: { en: "How often can I have this?", fr: "À quelle fréquence puis-je bénéficier de ce soin ?" },
        answer: {
          en: "This is discussed and agreed with you individually, based on your wellbeing goals.",
          fr: "Cela est discuté et convenu avec vous individuellement, selon vos objectifs de bien-être.",
        },
      },
    ],
    aftercare: {
      en: [
        "Mild tenderness at the injection site is normal and short-lived",
        "Stay hydrated for the rest of the day",
        "Continue a balanced diet alongside any wellness injections",
        "Contact us if you notice any unexpected reaction",
      ],
      fr: [
        "Une légère sensibilité au point d'injection est normale et passagère",
        "Restez bien hydratée pour le reste de la journée",
        "Poursuivez une alimentation équilibrée en complément des injections bien-être",
        "Contactez-nous en cas de réaction inhabituelle",
      ],
    },
    relatedSlugs: ["vitamin-injections", "wellness-injections", "new-client-consultation"],
    priceFrom: 45,
  },
  {
    id: "vitamin-injections",
    category: "wellness-injections",
    icon: HeartPulse,
    slug: { en: "vitamin-injections", fr: "injections-vitamines" },
    name: { en: "Vitamin Injections", fr: "Injections de Vitamines" },
    shortDescription: {
      en: "A broader range of targeted vitamin support, chosen to suit you.",
      fr: "Un éventail plus large de soutien vitaminique ciblé, choisi selon vos besoins.",
    },
    heroImage: images.vitaminsSpread,
    overview: {
      en: "Beyond B12, we offer a small range of targeted vitamin injections chosen to complement your individual wellness goals. Every option is discussed openly during consultation, including realistic expectations around any potential benefit.",
      fr: "Au-delà de la B12, nous proposons un éventail restreint d'injections vitaminiques ciblées, choisies selon vos objectifs de bien-être. Chaque option est discutée ouvertement en consultation, avec des attentes réalistes quant aux bénéfices potentiels.",
    },
    benefits: {
      en: [
        "A choice of targeted vitamin support",
        "Selected around your individual wellness goals",
        "Fast, simple appointments with no downtime",
        "Always discussed with realistic, honest expectations",
      ],
      fr: [
        "Un choix de soutien vitaminique ciblé",
        "Sélectionné selon vos objectifs de bien-être individuels",
        "Rendez-vous rapides et simples, sans éviction",
        "Toujours accompagné d'attentes honnêtes et réalistes",
      ],
    },
    whoItsFor: {
      en: [
        "Those curious about targeted vitamin support",
        "Clients already following a balanced, healthy lifestyle",
        "Anyone wanting an honest conversation about realistic benefits",
      ],
      fr: [
        "Celles curieuses d'un soutien vitaminique ciblé",
        "Les clientes suivant déjà un mode de vie sain et équilibré",
        "Toute personne souhaitant un échange honnête sur les bénéfices réalistes",
      ],
    },
    whatToExpect: {
      en: "We talk through your wellness goals and relevant history before recommending a suitable option. The injection itself is quick, with no preparation required.",
      fr: "Nous échangeons sur vos objectifs de bien-être et votre historique pertinent avant de recommander une option adaptée. L'injection elle-même est rapide, sans préparation nécessaire.",
    },
    process: [
      {
        title: { en: "Wellness discussion", fr: "Échange bien-être" },
        description: {
          en: "We discuss your goals and select a suitable option together.",
          fr: "Nous échangeons sur vos objectifs et sélectionnons ensemble une option adaptée.",
        },
      },
      {
        title: { en: "Quick injection", fr: "Injection rapide" },
        description: {
          en: "The injection is administered quickly with minimal discomfort.",
          fr: "L'injection est réalisée rapidement, avec un inconfort minime.",
        },
      },
      {
        title: { en: "On your way", fr: "Départ immédiat" },
        description: {
          en: "No downtime — return to your day immediately afterwards.",
          fr: "Aucune éviction — reprenez vos activités immédiatement après.",
        },
      },
    ],
    duration: { en: "15–20 minutes", fr: "15 à 20 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Any effects are individual; we'll discuss realistic timeframes for your chosen option.",
      fr: "Les effets varient selon les personnes ; nous discutons de délais réalistes pour l'option choisie.",
    },
    faqs: [
      {
        question: { en: "Which vitamin injection is right for me?", fr: "Quelle injection de vitamine me convient ?" },
        answer: {
          en: "This is decided together during consultation, based on your individual wellness goals and history.",
          fr: "Cela se décide ensemble en consultation, selon vos objectifs de bien-être et votre historique.",
        },
      },
      {
        question: { en: "Do these replace a balanced diet?", fr: "Ces injections remplacent-elles une alimentation équilibrée ?" },
        answer: {
          en: "No — they're intended as a complement to, not a replacement for, a balanced diet and healthy lifestyle.",
          fr: "Non — elles sont conçues comme un complément, et non un substitut, à une alimentation équilibrée et un mode de vie sain.",
        },
      },
    ],
    aftercare: {
      en: [
        "Mild tenderness at the injection site is normal and short-lived",
        "Stay hydrated for the rest of the day",
        "Maintain a balanced diet and lifestyle alongside your injections",
        "Contact us if you notice any unexpected reaction",
      ],
      fr: [
        "Une légère sensibilité au point d'injection est normale et passagère",
        "Restez bien hydratée pour le reste de la journée",
        "Maintenez une alimentation et un mode de vie équilibrés en complément",
        "Contactez-nous en cas de réaction inhabituelle",
      ],
    },
    relatedSlugs: ["vitamin-b12-injections", "wellness-injections", "new-client-consultation"],
    priceFrom: 55,
  },
  {
    id: "wellness-injections",
    category: "wellness-injections",
    icon: HeartPulse,
    slug: { en: "wellness-injections", fr: "injections-bien-etre" },
    name: { en: "Wellness Injections", fr: "Injections Bien-être" },
    shortDescription: {
      en: "Broader wellness support, chosen around your goals and reviewed regularly.",
      fr: "Un soutien bien-être plus global, choisi selon vos objectifs et revu régulièrement.",
    },
    heroImage: images.vitaminsSpread,
    overview: {
      en: "Our wellness injections sit alongside our vitamin range as a broader option for clients building an ongoing wellness routine with us. As with all injectable treatments, options and suitability are reviewed regularly and never oversold.",
      fr: "Nos injections bien-être complètent notre gamme de vitamines, en tant qu'option plus large pour les clientes construisant une routine bien-être régulière avec nous. Comme pour tout traitement injectable, les options et leur pertinence sont revues régulièrement, sans jamais être survendues.",
    },
    benefits: {
      en: [
        "Broader wellness support beyond single vitamins",
        "Options reviewed regularly to suit changing goals",
        "Fast, simple appointments with no downtime",
        "Always discussed with realistic, honest expectations",
      ],
      fr: [
        "Soutien bien-être plus large qu'une seule vitamine",
        "Options revues régulièrement selon l'évolution de vos objectifs",
        "Rendez-vous rapides et simples, sans éviction",
        "Toujours accompagné d'attentes honnêtes et réalistes",
      ],
    },
    whoItsFor: {
      en: [
        "Existing clients building an ongoing wellness routine with us",
        "Those wanting their options reviewed and adjusted over time",
        "Anyone wanting an honest conversation about realistic benefit",
      ],
      fr: [
        "Les clientes fidèles construisant une routine bien-être régulière avec nous",
        "Celles souhaitant que leurs options soient revues et ajustées dans le temps",
        "Toute personne souhaitant un échange honnête sur les bénéfices réalistes",
      ],
    },
    whatToExpect: {
      en: "We review your wellness goals at each visit and adjust our recommendations accordingly, keeping the experience simple, quick and pressure-free.",
      fr: "Nous revoyons vos objectifs bien-être à chaque visite et ajustons nos recommandations en conséquence, pour une expérience simple, rapide et sans pression.",
    },
    process: [
      {
        title: { en: "Goals review", fr: "Bilan des objectifs" },
        description: {
          en: "We revisit your wellness goals and any changes since your last visit.",
          fr: "Nous faisons le point sur vos objectifs et les éventuels changements depuis votre dernière visite.",
        },
      },
      {
        title: { en: "Quick injection", fr: "Injection rapide" },
        description: {
          en: "The injection is administered quickly with minimal discomfort.",
          fr: "L'injection est réalisée rapidement, avec un inconfort minime.",
        },
      },
      {
        title: { en: "On your way", fr: "Départ immédiat" },
        description: {
          en: "No downtime — return to your day immediately afterwards.",
          fr: "Aucune éviction — reprenez vos activités immédiatement après.",
        },
      },
    ],
    duration: { en: "15–20 minutes", fr: "15 à 20 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Any effects are individual; we'll discuss realistic timeframes together.",
      fr: "Les effets varient selon les personnes ; nous en discutons ensemble de façon réaliste.",
    },
    faqs: [
      {
        question: { en: "Is this only for existing clients?", fr: "Est-ce réservé aux clientes existantes ?" },
        answer: {
          en: "New clients are welcome too — we simply recommend starting with a consultation so we can understand your goals first.",
          fr: "Les nouvelles clientes sont également les bienvenues — nous recommandons simplement de commencer par une consultation pour bien comprendre vos objectifs.",
        },
      },
      {
        question: { en: "How do you decide what to recommend?", fr: "Comment décidez-vous de la recommandation ?" },
        answer: {
          en: "Recommendations are based entirely on your individual goals, history and how you've responded to any previous treatment.",
          fr: "Les recommandations reposent entièrement sur vos objectifs individuels, votre historique et votre réponse aux éventuels traitements précédents.",
        },
      },
    ],
    aftercare: {
      en: [
        "Mild tenderness at the injection site is normal and short-lived",
        "Stay hydrated for the rest of the day",
        "Maintain a balanced diet and lifestyle alongside your injections",
        "Let us know at your next visit how you've been feeling",
      ],
      fr: [
        "Une légère sensibilité au point d'injection est normale et passagère",
        "Restez bien hydratée pour le reste de la journée",
        "Maintenez une alimentation et un mode de vie équilibrés en complément",
        "Faites-nous part de votre ressenti lors de votre prochaine visite",
      ],
    },
    relatedSlugs: ["vitamin-injections", "vitamin-b12-injections", "treatment-review"],
    priceFrom: 60,
  },

  // ---------------------------------------------------------------------
  // CONSULTATION & AFTERCARE
  // ---------------------------------------------------------------------
  {
    id: "new-client-consultation",
    category: "consultation-aftercare",
    icon: Calendar,
    slug: { en: "new-client-consultation", fr: "consultation-nouveau-client" },
    name: { en: "New Client Consultation", fr: "Consultation Nouveau Client" },
    shortDescription: {
      en: "An unhurried, honest conversation about your skin, features and goals.",
      fr: "Un échange sincère et sans précipitation sur votre peau, vos traits et vos objectifs.",
    },
    heroImage: images.consultationNotes,
    overview: {
      en: "Every journey at Nova Aesthetic begins with a dedicated consultation. We take the time to understand your concerns, discuss suitable options honestly — including when a treatment isn't right for you — and build a plan entirely at your pace.",
      fr: "Chaque parcours chez Nova Aesthetic débute par une consultation dédiée. Nous prenons le temps de comprendre vos préoccupations, d'échanger honnêtement sur les options adaptées — y compris lorsqu'un traitement ne vous convient pas — et de construire un plan entièrement à votre rythme.",
    },
    benefits: {
      en: [
        "Unhurried, one-to-one time with a qualified practitioner",
        "Honest guidance, including when a treatment isn't recommended",
        "A clear plan with no pressure or obligation",
        "The foundation for every treatment plan we design",
      ],
      fr: [
        "Un temps dédié, sans précipitation, avec une praticienne qualifiée",
        "Des conseils honnêtes, y compris lorsqu'un traitement n'est pas recommandé",
        "Un plan clair, sans pression ni obligation",
        "Le socle de chaque plan de traitement que nous concevons",
      ],
    },
    whoItsFor: {
      en: [
        "Anyone new to Nova Aesthetic",
        "Those exploring options without committing to treatment",
        "Clients wanting a considered plan before their first appointment",
      ],
      fr: [
        "Toute nouvelle cliente chez Nova Aesthetic",
        "Celles souhaitant explorer les options sans engagement",
        "Les clientes souhaitant un plan réfléchi avant leur premier rendez-vous",
      ],
    },
    whatToExpect: {
      en: "We'll discuss your skin, features and goals, review relevant medical history, and talk openly through suitable options. You'll leave with a clear, written plan — with absolutely no obligation to book further treatment.",
      fr: "Nous échangeons sur votre peau, vos traits et vos objectifs, passons en revue votre historique médical pertinent, et discutons ouvertement des options adaptées. Vous repartez avec un plan clair et écrit — sans aucune obligation de réserver un traitement.",
    },
    process: [
      {
        title: { en: "Getting to know you", fr: "Faire connaissance" },
        description: {
          en: "We start with an open conversation about your goals and concerns.",
          fr: "Nous débutons par un échange ouvert sur vos objectifs et préoccupations.",
        },
      },
      {
        title: { en: "Assessment", fr: "Évaluation" },
        description: {
          en: "We assess your skin and features and discuss relevant history.",
          fr: "Nous évaluons votre peau et vos traits, et discutons de votre historique pertinent.",
        },
      },
      {
        title: { en: "Your plan", fr: "Votre plan" },
        description: {
          en: "We provide a clear written summary of recommended options and next steps.",
          fr: "Nous vous remettons un résumé écrit et clair des options recommandées et des prochaines étapes.",
        },
      },
    ],
    duration: { en: "45–60 minutes", fr: "45 à 60 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Not applicable — this is a consultation, not a treatment.",
      fr: "Non applicable — il s'agit d'une consultation, non d'un traitement.",
    },
    faqs: [
      {
        question: { en: "Am I obligated to book treatment afterwards?", fr: "Suis-je obligée de réserver un traitement ensuite ?" },
        answer: {
          en: "Not at all — the consultation is entirely for your benefit, with no pressure or obligation to proceed.",
          fr: "Absolument pas — la consultation est entièrement à votre bénéfice, sans pression ni obligation de poursuivre.",
        },
      },
      {
        question: { en: "What should I bring?", fr: "Que dois-je apporter ?" },
        answer: {
          en: "Just yourself and a note of any relevant medical history or medications — we'll guide the rest of the conversation.",
          fr: "Simplement vous-même, avec un aperçu de votre historique médical ou traitements en cours — nous guidons le reste de l'échange.",
        },
      },
    ],
    aftercare: {
      en: [
        "No aftercare is required following a consultation",
        "Take your time reviewing your written plan before deciding next steps",
        "Reach out with any follow-up questions at any time",
        "Book your first treatment whenever you feel ready — there's no deadline",
      ],
      fr: [
        "Aucune consigne post-soin n'est nécessaire après une consultation",
        "Prenez le temps d'étudier votre plan écrit avant de décider des prochaines étapes",
        "N'hésitez pas à nous recontacter pour toute question complémentaire",
        "Réservez votre premier traitement quand vous vous sentirez prête — sans aucune échéance",
      ],
    },
    relatedSlugs: ["treatment-review", "aftercare-guidance", "facial-profiling"],
    priceFrom: 0,
  },
  {
    id: "treatment-review",
    category: "consultation-aftercare",
    icon: ClipboardList,
    slug: { en: "treatment-review", fr: "bilan-de-traitement" },
    name: { en: "Treatment Review", fr: "Bilan de Traitement" },
    shortDescription: {
      en: "A dedicated check-in to assess your results and plan any next steps.",
      fr: "Un rendez-vous dédié pour évaluer vos résultats et planifier la suite.",
    },
    heroImage: images.consultationNotes,
    overview: {
      en: "A treatment review gives us dedicated time to assess how your results have settled, answer any questions, and discuss whether maintenance or further treatment would benefit you — always guided by what you actually want, not what we can sell.",
      fr: "Un bilan de traitement nous offre un temps dédié pour évaluer l'évolution de vos résultats, répondre à vos questions, et discuter de l'intérêt d'un entretien ou d'un traitement complémentaire — toujours guidé par vos souhaits réels, jamais par une logique commerciale.",
    },
    benefits: {
      en: [
        "Dedicated time to assess your settled results",
        "A chance to ask questions in an unhurried setting",
        "Honest guidance on maintenance or further treatment",
        "Helps us continually refine your personalised plan",
      ],
      fr: [
        "Un temps dédié pour évaluer vos résultats stabilisés",
        "L'occasion de poser vos questions sans précipitation",
        "Des conseils honnêtes sur l'entretien ou un traitement complémentaire",
        "Nous aide à affiner continuellement votre plan personnalisé",
      ],
    },
    whoItsFor: {
      en: [
        "Existing clients following a recent treatment",
        "Those wanting to discuss maintenance timing",
        "Anyone with questions about how their results have settled",
      ],
      fr: [
        "Les clientes existantes suite à un traitement récent",
        "Celles souhaitant discuter du calendrier d'entretien",
        "Toute personne ayant des questions sur l'évolution de ses résultats",
      ],
    },
    whatToExpect: {
      en: "We'll assess your results together, discuss how you're feeling about them, and agree on any next steps — whether that's maintenance, a new area of interest, or simply nothing further for now.",
      fr: "Nous évaluons vos résultats ensemble, échangeons sur votre ressenti, et convenons des prochaines étapes — qu'il s'agisse d'un entretien, d'une nouvelle zone d'intérêt, ou simplement de rien de plus pour le moment.",
    },
    process: [
      {
        title: { en: "Results check-in", fr: "Bilan des résultats" },
        description: {
          en: "We assess how your results have settled since treatment.",
          fr: "Nous évaluons l'évolution de vos résultats depuis le traitement.",
        },
      },
      {
        title: { en: "Open discussion", fr: "Échange ouvert" },
        description: {
          en: "We answer your questions and discuss how you're feeling about the outcome.",
          fr: "Nous répondons à vos questions et échangeons sur votre ressenti.",
        },
      },
      {
        title: { en: "Next steps", fr: "Prochaines étapes" },
        description: {
          en: "We agree together on maintenance timing or any further options.",
          fr: "Nous convenons ensemble du calendrier d'entretien ou d'options complémentaires.",
        },
      },
    ],
    duration: { en: "20–30 minutes", fr: "20 à 30 minutes" },
    downtime: { en: "None", fr: "Aucun" },
    resultsTimeline: {
      en: "Not applicable — this is a review appointment, not a treatment.",
      fr: "Non applicable — il s'agit d'un rendez-vous de bilan, non d'un traitement.",
    },
    faqs: [
      {
        question: { en: "Is a review appointment necessary?", fr: "Ce rendez-vous est-il obligatoire ?" },
        answer: {
          en: "We recommend it after most treatments so we can properly assess your result together, though it's always your choice.",
          fr: "Nous le recommandons après la plupart des traitements afin d'évaluer correctement le résultat ensemble, bien que cela reste toujours votre choix.",
        },
      },
      {
        question: { en: "Will I be pressured to book more treatment?", fr: "Serai-je incitée à réserver davantage de traitements ?" },
        answer: {
          en: "No — our reviews are focused entirely on your wellbeing and satisfaction, never on sales targets.",
          fr: "Non — nos bilans sont entièrement centrés sur votre bien-être et votre satisfaction, jamais sur des objectifs commerciaux.",
        },
      },
    ],
    aftercare: {
      en: [
        "No aftercare is required following a review appointment",
        "Continue any ongoing aftercare guidance from your original treatment",
        "Reach out any time between appointments with questions",
        "Book your next review whenever suits your routine",
      ],
      fr: [
        "Aucune consigne post-soin n'est nécessaire après ce rendez-vous",
        "Poursuivez les consignes en cours liées à votre traitement initial",
        "N'hésitez pas à nous contacter entre les rendez-vous",
        "Réservez votre prochain bilan selon votre propre rythme",
      ],
    },
    relatedSlugs: ["new-client-consultation", "aftercare-guidance", "wellness-injections"],
    priceFrom: 0,
  },
  {
    id: "aftercare-guidance",
    category: "consultation-aftercare",
    icon: Leaf,
    slug: { en: "aftercare-guidance", fr: "conseils-post-traitement" },
    name: { en: "Aftercare Guidance", fr: "Conseils Post-Traitement" },
    shortDescription: {
      en: "Clear, personal guidance to help your results settle beautifully.",
      fr: "Des conseils clairs et personnalisés pour un résultat qui s'installe en douceur.",
    },
    heroImage: images.spaAmbience,
    overview: {
      en: "Good results don't end when you leave the clinic. We provide clear, written aftercare guidance tailored to your specific treatment, plus ongoing support if you have any questions as you heal and settle into your results.",
      fr: "Un bon résultat ne s'arrête pas à votre sortie de la clinique. Nous fournissons des consignes post-traitement claires et écrites, adaptées à votre soin spécifique, ainsi qu'un accompagnement continu en cas de question pendant la cicatrisation.",
    },
    benefits: {
      en: [
        "Clear, personalised guidance for your specific treatment",
        "Ongoing support as your results settle",
        "Written summary you can refer back to at home",
        "Direct access to us if anything feels unexpected",
      ],
      fr: [
        "Des consignes claires et personnalisées selon votre soin",
        "Un accompagnement continu pendant que les résultats s'installent",
        "Un résumé écrit à consulter chez vous",
        "Un accès direct à nous en cas de ressenti inhabituel",
      ],
    },
    whoItsFor: {
      en: [
        "Every client following any treatment at Nova Aesthetic",
        "Those wanting reassurance during the healing process",
        "Anyone with questions after leaving the clinic",
      ],
      fr: [
        "Chaque cliente suite à un traitement chez Nova Aesthetic",
        "Celles souhaitant être rassurées pendant la cicatrisation",
        "Toute personne ayant des questions après avoir quitté la clinique",
      ],
    },
    whatToExpect: {
      en: "Before you leave, we talk through what to expect and provide written guidance specific to your treatment. Always follow your practitioner's individual instructions over general guidance where the two differ.",
      fr: "Avant votre départ, nous détaillons ce à quoi vous attendre et fournissons des consignes écrites spécifiques à votre traitement. Suivez toujours les instructions individuelles de votre praticienne en priorité sur les conseils généraux en cas de divergence.",
    },
    process: [
      {
        title: { en: "In-person guidance", fr: "Conseils en personne" },
        description: {
          en: "We talk through what to expect before you leave your appointment.",
          fr: "Nous détaillons ce à quoi vous attendre avant la fin de votre rendez-vous.",
        },
      },
      {
        title: { en: "Written summary", fr: "Résumé écrit" },
        description: {
          en: "You receive clear, written guidance specific to your treatment.",
          fr: "Vous recevez des consignes écrites et claires, spécifiques à votre traitement.",
        },
      },
      {
        title: { en: "Ongoing support", fr: "Accompagnement continu" },
        description: {
          en: "We remain available if anything feels unexpected as you heal.",
          fr: "Nous restons disponibles en cas de ressenti inhabituel pendant la cicatrisation.",
        },
      },
    ],
    duration: { en: "Included with every treatment", fr: "Inclus avec chaque traitement" },
    downtime: { en: "Not applicable", fr: "Non applicable" },
    resultsTimeline: {
      en: "Not applicable — this is guidance, not a treatment in itself.",
      fr: "Non applicable — il s'agit de conseils, non d'un traitement en soi.",
    },
    faqs: [
      {
        question: { en: "What if I have questions after hours?", fr: "Que faire en cas de question en dehors des horaires ?" },
        answer: {
          en: "Your written aftercare guidance covers most common questions; for anything urgent, contact details are always provided at your appointment.",
          fr: "Vos consignes écrites couvrent la plupart des questions courantes ; pour toute urgence, nos coordonnées vous sont toujours communiquées lors de votre rendez-vous.",
        },
      },
      {
        question: { en: "Does aftercare differ by treatment?", fr: "Les consignes varient-elles selon le traitement ?" },
        answer: {
          en: "Yes — guidance is always tailored to the specific treatment you've had, which is why we provide it individually rather than as one generic sheet.",
          fr: "Oui — les consignes sont toujours adaptées au traitement spécifique reçu, c'est pourquoi elles sont fournies individuellement plutôt que sous forme générique.",
        },
      },
    ],
    aftercare: {
      en: [
        "Always prioritise your practitioner's individual advice",
        "Keep your written aftercare summary somewhere easy to find",
        "Contact us with any concerns rather than waiting",
        "Attend any recommended review appointment for your treatment",
      ],
      fr: [
        "Privilégiez toujours les conseils individuels de votre praticienne",
        "Conservez votre résumé écrit dans un endroit facile d'accès",
        "Contactez-nous en cas de doute plutôt que d'attendre",
        "Assistez au rendez-vous de suivi recommandé pour votre traitement",
      ],
    },
    relatedSlugs: ["treatment-review", "new-client-consultation", "hydration-treatments"],
    priceFrom: 0,
  },
];

export function getTreatmentById(id: string) {
  return treatments.find((t) => t.id === id);
}

export function getTreatmentBySlug(locale: "en" | "fr", slug: string) {
  return treatments.find((t) => t.slug[locale] === slug);
}

export function getTreatmentsByCategory(category: Treatment["category"]) {
  return treatments.filter((t) => t.category === category);
}
