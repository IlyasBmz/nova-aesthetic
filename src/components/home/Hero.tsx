import { useTranslations } from "next-intl";
import { ButtonLink, ExternalButtonLink } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/data/images";
import { whatsappUrl } from "@/lib/data/site";

export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <div className="grid items-center gap-y-10 lg:grid-cols-2 lg:gap-x-10 xl:gap-x-16">
        <div className="px-6 py-16 md:px-10 lg:py-28 lg:pr-0">
          <Reveal className="flex flex-col gap-6">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h1 className="text-balance-pretty font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-[4rem]">
              {t("headingLine1")}
              <br />
              <em className="italic text-rose-deep">{t("headingAccent")}</em>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-taupe">
              {t("description")}
            </p>
            <div className="mt-2 flex flex-col flex-wrap gap-4 sm:flex-row">
              <ExternalButtonLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg">
                {t("primaryCta")}
              </ExternalButtonLink>
              <ButtonLink href="/treatments" variant="outline" size="lg">
                {t("secondaryCta")}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="relative aspect-[736/788] w-full">
          <ClinicImage
            image={images.heroPractitioner}
            width={900}
            height={964}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
            imgClassName="object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory/60 to-transparent lg:hidden" />
        </div>
      </div>
    </section>
  );
}
