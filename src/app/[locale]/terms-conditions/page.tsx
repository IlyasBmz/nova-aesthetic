import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { LegalPageContent } from "@/components/ui/LegalPageContent";
import { termsConditionsSections } from "@/lib/data/legal";
import type { AppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.termsConditions" });

  return { title: t("heading"), description: t("description") };
}

export default async function TermsConditionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal.termsConditions" });

  return (
    <>
      <PageHero title={t("heading")} description={t("description")} align="left" />
      <LegalPageContent sections={termsConditionsSections} locale={locale as AppLocale} />
    </>
  );
}
