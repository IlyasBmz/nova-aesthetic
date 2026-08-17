import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data/testimonials";
import type { AppLocale } from "@/i18n/routing";

export function Testimonials() {
  const t = useTranslations("home.testimonials");
  const locale = useLocale() as AppLocale;

  return (
    <section className="py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading eyebrow={t("eyebrow")} title={t("heading")} align="center" className="mx-auto" />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 80}
              className="flex flex-col gap-4 border border-hairline bg-white p-7"
            >
              <StarRating rating={testimonial.rating} />
              <p className="flex-1 font-serif text-lg italic leading-snug text-ink">
                “{testimonial.quote[locale]}”
              </p>
              <div className="text-sm">
                <p className="font-semibold text-ink">{testimonial.name}</p>
                <p className="text-taupe">{testimonial.treatment[locale]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
