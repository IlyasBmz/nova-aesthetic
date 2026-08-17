import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "consultationPage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function BookConsultationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "consultationPage" });
  const common = await getTranslations({ locale, namespace: "common" });
  const steps = t.raw("steps") as { title: string; description: string }[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} />

      <section className="border-b border-hairline py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 100} className="flex flex-col gap-3">
              <span className="font-serif text-3xl text-rose-deep">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-xl text-ink">{step.title}</h3>
              <p className="text-sm leading-relaxed text-taupe">{step.description}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="mb-6 text-center font-serif text-2xl text-ink">{t("formTitle")}</h2>
            <ConsultationForm
              submitLabel={common("requestMyConsultation")}
              successHeading={t("heading")}
              successDescription={t("description")}
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
