import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { SplitSection } from "@/components/ui/SplitSection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { images } from "@/lib/data/images";
import { team } from "@/lib/data/team";
import type { AppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });

  return {
    title: t("heading"),
    description: t("intro"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const finalCta = await getTranslations({ locale, namespace: "home.finalCta" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("intro")} />

      <SplitSection
        eyebrow={t("philosophy.eyebrow")}
        title={t("philosophy.heading")}
        description={t("philosophy.description")}
        image={images.practitionerWithClient}
      />

      <SplitSection
        eyebrow={t("approach.eyebrow")}
        title={t("approach.heading")}
        description={t("approach.description")}
        image={images.consultationNotes}
        reverse
        tint
      />

      <section className="border-b border-hairline py-16 lg:py-20">
        <Container className="flex flex-col gap-12">
          <Reveal className="flex flex-col items-center gap-3 text-center">
            <span className="eyebrow">{t("team.eyebrow")}</span>
            <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t("team.heading")}</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.id} delay={index * 100} className="flex flex-col gap-4">
                <div className="img-zoom relative h-80 overflow-hidden">
                  <ClinicImage image={member.image} width={500} height={620} className="h-full w-full" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-ink">{member.name}</h3>
                  <p className="text-sm text-rose-deep">{member.role[l]}</p>
                  <p className="mt-2 text-sm leading-relaxed text-taupe">{member.bio[l]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SplitSection
        eyebrow={t("qualifications.eyebrow")}
        title={t("qualifications.heading")}
        description={t("qualifications.description")}
        image={images.naturalSkinPortrait}
        tint
      />

      <SplitSection
        eyebrow={t("naturalResults.eyebrow")}
        title={t("naturalResults.heading")}
        description={t("naturalResults.description")}
        image={images.editorialPortraitBlush}
        reverse
      />

      <SplitSection
        eyebrow={t("clinicEnvironment.eyebrow")}
        title={t("clinicEnvironment.heading")}
        description={t("clinicEnvironment.description")}
        image={images.loungeInterior}
        tint
      />

      <SplitSection
        eyebrow={t("safety.eyebrow")}
        title={t("safety.heading")}
        description={t("safety.description")}
        image={images.clinicTreatmentRoom}
        reverse
      />

      <CtaBanner
        heading={finalCta("heading")}
        subtitle={finalCta("subtitle")}
        ctaLabel={t("cta")}
      />
    </>
  );
}
