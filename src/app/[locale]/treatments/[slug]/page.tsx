import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { TreatmentPageTemplate } from "@/components/treatments/TreatmentPageTemplate";
import { getTreatmentBySlug, treatments } from "@/lib/data/treatments";
import { routing, type AppLocale } from "@/i18n/routing";
import { site } from "@/lib/data/site";

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    treatments.map((treatment) => ({
      locale,
      slug: treatment.slug[locale],
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const treatment = getTreatmentBySlug(locale as AppLocale, slug);

  if (!treatment) return {};

  const l = locale as AppLocale;

  return {
    title: treatment.name[l],
    description: treatment.shortDescription[l],
    alternates: {
      languages: {
        en: `/treatments/${treatment.slug.en}`,
        fr: `/fr/traitements/${treatment.slug.fr}`,
      },
    },
    openGraph: {
      title: `${treatment.name[l]} — ${site.name}`,
      description: treatment.shortDescription[l],
    },
  };
}

export default async function TreatmentPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const treatment = getTreatmentBySlug(l, slug);

  if (!treatment) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.name[l],
    description: treatment.shortDescription[l],
    howPerformed: treatment.whatToExpect[l],
    provider: {
      "@type": "MedicalBusiness",
      name: site.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TreatmentPageTemplate treatment={treatment} />
    </>
  );
}
