import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { TreatmentCard } from "./TreatmentCard";
import { getTreatmentsByCategory } from "@/lib/data/treatments";
import type { TreatmentCategoryId } from "@/types/content";

export function TreatmentCategorySection({ category }: { category: TreatmentCategoryId }) {
  const t = useTranslations("treatmentsPage.categories");
  const treatments = getTreatmentsByCategory(category);

  return (
    <section id={category} className="border-b border-hairline py-16 lg:py-20">
      <Container className="flex flex-col gap-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">{t(`${category}.title`)}</h2>
          <p className="mt-3 text-base leading-relaxed text-taupe">
            {t(`${category}.description`)}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment) => (
            <TreatmentCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </Container>
    </section>
  );
}
