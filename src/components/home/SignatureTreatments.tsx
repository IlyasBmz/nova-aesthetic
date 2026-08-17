import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TreatmentCard } from "@/components/treatments/TreatmentCard";
import { getTreatmentById } from "@/lib/data/treatments";

const signatureIds = [
  "anti-wrinkle",
  "lip-filler",
  "dermal-filler",
  "skin-boosters",
  "vitamin-injections",
] as const;

export function SignatureTreatments() {
  const t = useTranslations("home.signatureTreatments");
  const common = useTranslations("common");

  const treatments = signatureIds
    .map((id) => getTreatmentById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section className="bg-blush-soft/40 py-20 lg:py-28">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("heading")}
            subtitle={t("subtitle")}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {treatments.map((treatment, index) => (
            <Reveal key={treatment.id} delay={index * 80}>
              <TreatmentCard treatment={treatment} />
            </Reveal>
          ))}
        </div>

        <Reveal className="self-center">
          <ButtonLink href="/treatments" variant="outline" size="lg">
            {common("viewAllTreatments")}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
