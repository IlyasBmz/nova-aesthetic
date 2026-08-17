import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { TreatmentCategorySection } from "@/components/treatments/TreatmentCategorySection";
import { CtaBanner } from "@/components/ui/CtaBanner";
import type { TreatmentCategoryId } from "@/types/content";

const categories: TreatmentCategoryId[] = [
  "facial-aesthetics",
  "skin-treatments",
  "wellness-injections",
  "consultation-aftercare",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "treatmentsPage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function TreatmentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "treatmentsPage" });
  const common = await getTranslations({ locale, namespace: "common" });
  const home = await getTranslations({ locale, namespace: "home.finalCta" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} />
      {categories.map((category) => (
        <TreatmentCategorySection key={category} category={category} />
      ))}
      <CtaBanner
        heading={home("heading")}
        subtitle={home("subtitle")}
        ctaLabel={common("bookConsultation")}
      />
    </>
  );
}
