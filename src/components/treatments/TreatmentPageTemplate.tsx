import { Check, Clock, Hourglass, TrendingUp, Users2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ExternalButtonLink } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { TreatmentCard } from "./TreatmentCard";
import { getTreatmentById } from "@/lib/data/treatments";
import { whatsappUrl } from "@/lib/data/site";
import type { AppLocale } from "@/i18n/routing";
import type { Treatment } from "@/types/content";

export function TreatmentPageTemplate({ treatment }: { treatment: Treatment }) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations();
  const common = useTranslations("common");
  const Icon = treatment.icon;

  const relatedTreatments = treatment.relatedSlugs
    .map((id) => getTreatmentById(id))
    .filter((rt): rt is Treatment => Boolean(rt));

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t("nav.treatments"), href: "/treatments" },
          { label: treatment.name[locale] },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-hairline">
        <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-2">
          <div className="container-nova py-14 lg:py-20">
            <Reveal className="flex max-w-xl flex-col gap-5">
              <Icon className="h-8 w-8 text-rose-deep" strokeWidth={1.25} />
              <h1 className="font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
                {treatment.name[locale]}
              </h1>
              <p className="text-base leading-relaxed text-taupe">
                {treatment.shortDescription[locale]}
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-rose-deep">
                {common("priceFrom")} £{treatment.priceFrom > 0 ? treatment.priceFrom : "—"}
              </div>
              <div>
                <ExternalButtonLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                >
                  {common("bookConsultation")}
                </ExternalButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="relative h-[380px] lg:h-[560px]">
            <ClinicImage
              image={treatment.heroImage}
              width={900}
              height={1100}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-b border-hairline py-16 lg:py-20">
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-4">
            <span className="eyebrow">{common("overview")}</span>
            <p className="text-lg leading-relaxed text-ink">{treatment.overview[locale]}</p>
          </Reveal>
        </Container>
      </section>

      {/* Benefits & Who it's for */}
      <section className="border-b border-hairline bg-blush-soft/40 py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-5">
            <h2 className="font-serif text-2xl text-ink">{common("benefits")}</h2>
            <ul className="flex flex-col gap-3">
              {treatment.benefits[locale].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" strokeWidth={2} />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="flex flex-col gap-5">
            <h2 className="font-serif text-2xl text-ink">{common("whoItsFor")}</h2>
            <ul className="flex flex-col gap-3">
              {treatment.whoItsFor[locale].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <Users2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" strokeWidth={1.5} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* What to expect */}
      <section className="border-b border-hairline py-16 lg:py-20">
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-4">
            <h2 className="font-serif text-2xl text-ink">{common("whatToExpect")}</h2>
            <p className="text-base leading-relaxed text-taupe">{treatment.whatToExpect[locale]}</p>
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section className="border-b border-hairline bg-blush-soft/40 py-16 lg:py-20">
        <Container className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-serif text-2xl text-ink">{common("process")}</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {treatment.process.map((step, index) => (
              <Reveal key={step.title[locale]} delay={index * 100} className="flex flex-col gap-3">
                <span className="font-serif text-3xl text-rose-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-lg text-ink">{step.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-taupe">{step.description[locale]}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Info grid: duration / downtime / results */}
      <section className="border-b border-hairline py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-3">
            <Reveal className="flex flex-col items-center gap-3 bg-white p-8 text-center">
              <Clock className="h-6 w-6 text-rose-deep" strokeWidth={1.25} />
              <span className="eyebrow">{common("duration")}</span>
              <p className="text-sm text-ink">{treatment.duration[locale]}</p>
            </Reveal>
            <Reveal delay={80} className="flex flex-col items-center gap-3 bg-white p-8 text-center">
              <Hourglass className="h-6 w-6 text-rose-deep" strokeWidth={1.25} />
              <span className="eyebrow">{common("downtime")}</span>
              <p className="text-sm text-ink">{treatment.downtime[locale]}</p>
            </Reveal>
            <Reveal delay={160} className="flex flex-col items-center gap-3 bg-white p-8 text-center">
              <TrendingUp className="h-6 w-6 text-rose-deep" strokeWidth={1.25} />
              <span className="eyebrow">{common("resultsTimeline")}</span>
              <p className="text-sm text-ink">{treatment.resultsTimeline[locale]}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="border-b border-hairline bg-blush-soft/40 py-16 lg:py-20">
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-8">
            <h2 className="font-serif text-2xl text-ink">
              {common("frequentlyAskedQuestions")}
            </h2>
            <Accordion
              items={treatment.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              }))}
            />
          </Reveal>
        </Container>
      </section>

      {/* Aftercare */}
      <section className="border-b border-hairline py-16 lg:py-20">
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-5">
            <h2 className="font-serif text-2xl text-ink">{common("aftercare")}</h2>
            <ul className="flex flex-col gap-3">
              {treatment.aftercare[locale].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Related treatments */}
      {relatedTreatments.length > 0 ? (
        <section className="border-b border-hairline bg-blush-soft/40 py-16 lg:py-20">
          <Container className="flex flex-col gap-10">
            <Reveal>
              <h2 className="font-serif text-2xl text-ink">{common("relatedTreatments")}</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedTreatments.map((related, index) => (
                <Reveal key={related.id} delay={index * 80}>
                  <TreatmentCard treatment={related} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CtaBanner
        heading={t("home.finalCta.heading")}
        subtitle={t("home.finalCta.subtitle")}
        ctaLabel={common("bookConsultation")}
      />
    </>
  );
}
