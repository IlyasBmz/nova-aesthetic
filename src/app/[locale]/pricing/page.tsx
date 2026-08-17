import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { getTreatmentsByCategory } from "@/lib/data/treatments";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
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
  const t = await getTranslations({ locale, namespace: "pricingPage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "pricingPage" });
  const categoryT = await getTranslations({ locale, namespace: "treatmentsPage.categories" });
  const common = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} />

      <section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-16">
          {categories.map((category) => (
            <div key={category} className="flex flex-col gap-6">
              <Reveal>
                <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                  {categoryT(`${category}.title`)}
                </h2>
              </Reveal>
              <div className="divide-y divide-hairline border-y border-hairline">
                {getTreatmentsByCategory(category).map((treatment) => (
                  <Link
                    key={treatment.id}
                    href={{
                      pathname: "/treatments/[slug]",
                      params: { slug: treatment.slug[l] },
                    }}
                    className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-blush-soft/30"
                  >
                    <span className="font-serif text-lg text-ink group-hover:text-rose-deep sm:text-xl">
                      {treatment.name[l]}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-sm font-semibold uppercase tracking-wide text-taupe">
                      {treatment.priceFrom > 0
                        ? `${common("priceFrom")} £${treatment.priceFrom}`
                        : common("bookConsultation")}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <Reveal className="border border-hairline bg-blush-soft/40 p-6 text-center text-sm text-taupe">
            {t("disclaimer")}
          </Reveal>
        </Container>
      </section>

      <CtaBanner
        heading={t("heading")}
        subtitle={t("description")}
        ctaLabel={t("cta")}
      />
    </>
  );
}
