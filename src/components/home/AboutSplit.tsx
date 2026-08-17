import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/data/images";

export function AboutSplit() {
  const t = useTranslations("home.about");
  const common = useTranslations("common");
  const checklist = t.raw("checklist") as string[];

  return (
    <section className="py-20 lg:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="img-zoom relative h-[420px] overflow-hidden lg:h-[560px]">
          <ClinicImage
            image={images.clinicTreatmentRoom}
            width={800}
            height={1000}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
          />
        </Reveal>

        <Reveal delay={100} className="flex flex-col gap-6">
          <span className="eyebrow">{t("eyebrow")}</span>
          <h2 className="font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
            {t("headingLine1")}
            <br />
            {t("headingLine2")}
            <br />
            <em className="italic text-rose-deep">{t("headingAccent")}</em>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-taupe">
            {t("description")}
          </p>
          <ul className="flex flex-col gap-3">
            {checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-ink">
                <Check className="h-4 w-4 shrink-0 text-rose-deep" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
          <div>
            <ButtonLink href="/about" size="lg">
              {common("meetTheTeam")}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
