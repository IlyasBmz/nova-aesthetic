import { Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ExternalButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappUrl } from "@/lib/data/site";

export function ConsultationCard() {
  const t = useTranslations("home.consultationCard");

  return (
    <section className="py-4">
      <Container>
        <Reveal className="flex flex-col items-center gap-5 border border-hairline bg-white px-8 py-14 text-center sm:px-16">
          <Calendar className="h-9 w-9 text-rose-deep" strokeWidth={1.25} />
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">{t("title")}</h2>
          <p className="max-w-md text-taupe">{t("description")}</p>
          <ExternalButtonLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg">
            {t("cta")}
          </ExternalButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
