import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { faqCategories } from "@/lib/data/faqs";
import type { AppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faqsPage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function FaqsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "faqsPage" });
  const finalCta = await getTranslations({ locale, namespace: "home.finalCta" });
  const common = await getTranslations({ locale, namespace: "common" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.question[l],
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer[l],
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} />

      <section className="py-16 lg:py-20">
        <Container className="mx-auto flex max-w-3xl flex-col gap-14">
          {faqCategories.map((category) => (
            <div key={category.id} className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">
                {category.title[l]}
              </h2>
              <Accordion
                items={category.items.map((item) => ({
                  question: item.question[l],
                  answer: item.answer[l],
                }))}
              />
            </div>
          ))}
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
