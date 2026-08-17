import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { ExternalButtonLink } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/data/site";

export function WhatsAppCta() {
  const t = useTranslations("contactPage");
  const common = useTranslations("common");

  return (
    <div className="flex flex-col gap-4 border border-hairline bg-blush-soft/40 p-6">
      <MessageCircle className="h-7 w-7 text-rose-deep" strokeWidth={1.25} />
      <h3 className="font-serif text-lg text-ink">{t("whatsappTitle")}</h3>
      <p className="text-sm text-taupe">{t("whatsappDescription")}</p>
      <ExternalButtonLink
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        size="md"
        className="self-start"
      >
        {common("messageOnWhatsapp")}
      </ExternalButtonLink>
    </div>
  );
}
