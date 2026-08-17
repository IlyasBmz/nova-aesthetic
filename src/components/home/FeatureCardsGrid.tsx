import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink, ExternalButtonLink } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/data/images";
import { site } from "@/lib/data/site";

const cards = [
  { key: "consultation", image: images.consultationNotes, href: "/book-consultation" as const },
  { key: "products", image: images.productsOnTowels, href: "/about" as const },
  { key: "aftercare", image: images.spaAmbience, href: "/aftercare" as const },
] as const;

export function FeatureCardsGrid() {
  const t = useTranslations("home.featureCards");
  const common = useTranslations("common");

  return (
    <section className="border-y border-hairline bg-white py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading eyebrow={t("eyebrow")} title={t("heading")} />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <Reveal
              key={card.key}
              delay={index * 80}
              className="flex flex-col border border-hairline"
            >
              <div className="img-zoom relative h-64 overflow-hidden">
                <ClinicImage image={card.image} width={500} height={640} className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-serif text-lg text-ink">{t(`${card.key}.title`)}</h3>
                <p className="flex-1 text-sm leading-relaxed text-taupe">
                  {t(`${card.key}.description`)}
                </p>
                <ButtonLink href={card.href} variant="ghost" size="md" className="self-start px-0">
                  {common("learnMore")}
                </ButtonLink>
              </div>
            </Reveal>
          ))}

          <Reveal delay={240} className="flex flex-col border border-hairline">
            <div className="img-zoom relative h-64 overflow-hidden">
              <ClinicImage image={images.clinicTreatmentRoom} width={500} height={640} className="h-full w-full" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="font-serif text-lg text-ink">{t("visit.title")}</h3>
              <p className="flex-1 text-sm leading-relaxed text-taupe">
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city} {site.address.postcode}
              </p>
              <ExternalButtonLink
                href={site.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="md"
                className="self-start px-0"
              >
                {common("getDirections")}
              </ExternalButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
