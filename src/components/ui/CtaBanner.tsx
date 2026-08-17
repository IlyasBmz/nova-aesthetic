import { Container } from "@/components/ui/Container";
import { ExternalButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappUrl } from "@/lib/data/site";

export function CtaBanner({
  heading,
  subtitle,
  ctaLabel,
}: {
  heading: React.ReactNode;
  subtitle?: React.ReactNode;
  ctaLabel: string;
}) {
  return (
    <section className="bg-blush py-20 lg:py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal className="flex flex-col items-center gap-6">
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.1] text-ink sm:text-5xl">
            {heading}
          </h2>
          {subtitle ? (
            <p className="max-w-xl text-base leading-relaxed text-ink/80">{subtitle}</p>
          ) : null}
          <ExternalButtonLink
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="inverse"
            size="lg"
          >
            {ctaLabel}
          </ExternalButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
