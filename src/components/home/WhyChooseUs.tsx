import { useTranslations } from "next-intl";
import { Stethoscope, Leaf, HeartHandshake, Gem, LifeBuoy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Stethoscope, Leaf, HeartHandshake, Gem, LifeBuoy];

export function WhyChooseUs() {
  const t = useTranslations("home.whyChoose");
  const reasons = t.raw("reasons") as { title: string; description: string }[];

  return (
    <section className="bg-blush-soft/40 py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading eyebrow={t("eyebrow")} title={t("heading")} align="center" className="mx-auto" />
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((reason, index) => {
            const Icon = icons[index] ?? Gem;
            return (
              <Reveal
                key={reason.title}
                delay={index * 80}
                className="flex flex-col items-center gap-4 bg-white p-8 text-center"
              >
                <Icon className="h-7 w-7 text-rose-deep" strokeWidth={1.25} />
                <h3 className="font-serif text-lg text-ink">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-taupe">{reason.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
