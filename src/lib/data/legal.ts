import type { LocalizedText } from "@/types/content";

export interface LegalSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export const privacyPolicySections: LegalSection[] = [
  {
    heading: { en: "Information We Collect", fr: "Informations Que Nous Collectons" },
    body: {
      en: "When you request a consultation or contact us through our website, we collect the details you provide — such as your name, email address, phone number and any information about your treatment interests. We only collect what's needed to respond to your enquiry and provide our services.",
      fr: "Lorsque vous demandez une consultation ou nous contactez via notre site, nous collectons les informations que vous fournissez — nom, email, téléphone et toute information relative à vos intérêts de traitement. Nous ne collectons que ce qui est nécessaire pour répondre à votre demande et fournir nos services.",
    },
  },
  {
    heading: { en: "How We Use Your Information", fr: "Utilisation de Vos Informations" },
    body: {
      en: "We use your information to respond to enquiries, arrange consultations and appointments, maintain accurate medical and treatment records, and — where you've agreed — send you relevant updates. We never sell your personal information to third parties.",
      fr: "Nous utilisons vos informations pour répondre à vos demandes, organiser consultations et rendez-vous, tenir des dossiers médicaux et de traitement précis, et — avec votre accord — vous envoyer des informations pertinentes. Nous ne vendons jamais vos données personnelles à des tiers.",
    },
  },
  {
    heading: { en: "Data Security", fr: "Sécurité des Données" },
    body: {
      en: "We take appropriate technical and organisational measures to protect your personal information against unauthorised access, loss or misuse, in line with applicable data protection law.",
      fr: "Nous prenons des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, perte ou usage abusif, conformément à la réglementation applicable en matière de protection des données.",
    },
  },
  {
    heading: { en: "Your Rights", fr: "Vos Droits" },
    body: {
      en: "You have the right to access, correct or request deletion of your personal information at any time. To make a request, please contact us using the details on our Contact page.",
      fr: "Vous disposez à tout moment d'un droit d'accès, de rectification ou de suppression de vos données personnelles. Pour exercer ce droit, contactez-nous via les coordonnées de notre page Contact.",
    },
  },
];

export const termsConditionsSections: LegalSection[] = [
  {
    heading: { en: "Consultations & Treatment", fr: "Consultations et Traitements" },
    body: {
      en: "All treatments are subject to a prior consultation to confirm suitability. We reserve the right to decline treatment where it is not considered appropriate or safe for a client.",
      fr: "Tous les traitements sont soumis à une consultation préalable permettant de confirmer leur adéquation. Nous nous réservons le droit de refuser un traitement s'il n'est pas jugé approprié ou sûr pour la cliente.",
    },
  },
  {
    heading: { en: "Bookings & Cancellations", fr: "Réservations et Annulations" },
    body: {
      en: "We ask that you provide as much notice as possible if you need to cancel or reschedule an appointment, so we can offer the slot to another client.",
      fr: "Nous vous demandons de nous prévenir dès que possible en cas d'annulation ou de report d'un rendez-vous, afin de proposer ce créneau à une autre cliente.",
    },
  },
  {
    heading: { en: "Pricing", fr: "Tarifs" },
    body: {
      en: "Prices displayed on our website are indicative starting prices. Final pricing is always confirmed during your consultation, based on your individual treatment plan.",
      fr: "Les tarifs affichés sur notre site sont des prix de départ indicatifs. Le tarif définitif est toujours confirmé lors de votre consultation, selon votre plan de traitement personnalisé.",
    },
  },
  {
    heading: { en: "Website Use", fr: "Utilisation du Site" },
    body: {
      en: "The content of this website is provided for general information purposes and does not constitute medical advice. Always seek personalised guidance during a consultation before proceeding with any treatment.",
      fr: "Le contenu de ce site est fourni à titre informatif général et ne constitue pas un avis médical. Sollicitez toujours des conseils personnalisés lors d'une consultation avant tout traitement.",
    },
  },
];

export const cookiePolicySections: LegalSection[] = [
  {
    heading: { en: "What Are Cookies", fr: "Que Sont Les Cookies" },
    body: {
      en: "Cookies are small text files stored on your device that help our website function properly and allow us to understand how visitors use our site.",
      fr: "Les cookies sont de petits fichiers texte stockés sur votre appareil qui permettent à notre site de fonctionner correctement et nous aident à comprendre comment il est utilisé.",
    },
  },
  {
    heading: { en: "How We Use Cookies", fr: "Utilisation des Cookies" },
    body: {
      en: "We use essential cookies to remember your language preference and ensure core site functionality, along with limited analytics cookies to help us improve the website experience.",
      fr: "Nous utilisons des cookies essentiels pour mémoriser votre préférence de langue et assurer le bon fonctionnement du site, ainsi que des cookies analytiques limités pour améliorer l'expérience du site.",
    },
  },
  {
    heading: { en: "Managing Cookies", fr: "Gestion des Cookies" },
    body: {
      en: "You can control or disable cookies through your browser settings at any time. Please note that disabling certain cookies may affect how parts of our website function.",
      fr: "Vous pouvez à tout moment contrôler ou désactiver les cookies via les paramètres de votre navigateur. La désactivation de certains cookies peut affecter le fonctionnement de certaines parties du site.",
    },
  },
];
