import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { ExternalButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/data/images";
import { site } from "@/lib/data/site";

const gridImages = [
  images.editorialPortraitBlush,
  images.hairBlushBackdrop,
  images.makeupBrushesFlatlay,
  images.makeupFlowersFlatlay,
  images.hotStoneWellness,
  images.spaAmbience,
];

export function InstagramGrid() {
  const t = useTranslations("home.instagram");
  const common = useTranslations("common");

  return (
    <section className="border-t border-hairline bg-white py-20 lg:py-28">
      <Container className="flex flex-col gap-10">
        <Reveal className="flex flex-col items-center gap-2 text-center">
          <span className="eyebrow">{t("eyebrow")}</span>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t("heading")}</h2>
          <p className="text-sm text-rose-deep">{t("handle")}</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {gridImages.map((image, index) => (
            <Reveal key={index} delay={index * 60} className="img-zoom aspect-square overflow-hidden">
              <ClinicImage image={image} width={320} height={320} className="h-full w-full" />
            </Reveal>
          ))}
        </div>

        <ExternalButtonLink
          href={site.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="lg"
          className="mx-auto"
        >
          {common("followOnInstagram")}
        </ExternalButtonLink>
      </Container>
    </section>
  );
}
