import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { getTreatmentById } from "@/lib/data/treatments";
import type { AppLocale } from "@/i18n/routing";

const aftercareTreatmentIds = [
  "anti-wrinkle",
  "lip-filler",
  "dermal-filler",
  "skin-boosters",
  "microneedling",
  "chemical-peels",
  "vitamin-injections",
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aftercarePage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function AftercarePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "aftercarePage" });
  const common = await getTranslations({ locale, namespace: "common" });
  const finalCta = await getTranslations({ locale, namespace: "home.finalCta" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <Reveal className="border border-hairline bg-blush-soft/40 p-6 text-center text-sm text-taupe">
            {t("disclaimer")}
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {aftercareTreatmentIds.map((id, index) => {
              const treatment = getTreatmentById(id);
              if (!treatment) return null;
              return (
                <Reveal
                  key={id}
                  delay={index * 60}
                  className="flex flex-col gap-4 border border-hairline bg-white p-7"
                >
                  <h2 className="font-serif text-xl text-ink">{treatment.name[l]}</h2>
                  <ul className="flex flex-col gap-2.5">
                    {treatment.aftercare[l].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-taupe">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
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
