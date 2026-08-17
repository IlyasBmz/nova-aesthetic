import { useTranslations } from "next-intl";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function FinalCta() {
  const t = useTranslations("home.finalCta");

  return (
    <CtaBanner
      heading={t("heading")}
      subtitle={t("subtitle")}
      ctaLabel={t("cta")}
    />
  );
}
