import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { TrustPoints } from "@/components/home/TrustPoints";
import { SignatureTreatments } from "@/components/home/SignatureTreatments";
import { AboutSplit } from "@/components/home/AboutSplit";
import { ConsultationCard } from "@/components/home/ConsultationCard";
import { FeatureCardsGrid } from "@/components/home/FeatureCardsGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { FinalCta } from "@/components/home/FinalCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.hero" });

  return {
    title: `${t("headingLine1")} ${t("headingAccent")}`,
    description: t("description"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <TrustPoints />
      <SignatureTreatments />
      <AboutSplit />
      <ConsultationCard />
      <FeatureCardsGrid />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGrid />
      <FinalCta />
    </>
  );
}
