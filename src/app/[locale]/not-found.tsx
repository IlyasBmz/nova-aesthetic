import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <Container className="flex flex-col items-center gap-6 py-32 text-center">
      <span className="eyebrow">404</span>
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">{t("heading")}</h1>
      <p className="max-w-md text-taupe">{t("description")}</p>
      <ButtonLink href="/" size="lg">
        {t("cta")}
      </ButtonLink>
    </Container>
  );
}
