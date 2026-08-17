import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ResultsGallery } from "@/components/results/ResultsGallery";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "resultsPage" });

  return {
    title: `${t("headingLine1")} ${t("headingAccent")}`,
    description: t("description"),
  };
}

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "resultsPage" });
  const finalCta = await getTranslations({ locale, namespace: "home.finalCta" });
  const common = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={
          <>
            {t("headingLine1")}
            <br />
            <em>{t("headingAccent")}</em>
          </>
        }
        description={t("description")}
      />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <p className="mx-auto max-w-2xl text-center text-sm text-taupe">{t("disclaimer")}</p>
          <ResultsGallery />
        </Container>
      </section>

      <CtaBanner
        heading={finalCta("heading")}
        subtitle={finalCta("subtitle")}
        ctaLabel={common("bookConsultation")}
      />
    </>
  );
}
