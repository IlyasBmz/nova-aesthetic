import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import type { AppLocale } from "@/i18n/routing";
import type { LegalSection } from "@/lib/data/legal";

export function LegalPageContent({
  sections,
  locale,
}: {
  sections: LegalSection[];
  locale: AppLocale;
}) {
  return (
    <section className="py-16 lg:py-20">
      <Container className="mx-auto flex max-w-2xl flex-col gap-12">
        {sections.map((section) => (
          <Reveal key={section.heading[locale]} className="flex flex-col gap-3">
            <h2 className="font-serif text-2xl text-ink">{section.heading[locale]}</h2>
            <p className="text-base leading-relaxed text-taupe">{section.body[locale]}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
