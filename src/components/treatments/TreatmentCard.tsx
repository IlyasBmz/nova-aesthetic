import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { Treatment } from "@/types/content";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("common");
  const Icon = treatment.icon;

  return (
    <Link
      href={{ pathname: "/treatments/[slug]", params: { slug: treatment.slug[locale] } }}
      className="group flex h-full flex-col gap-5 border border-hairline bg-white p-8 transition-colors duration-300 hover:border-rose-deep"
    >
      <Icon className="h-8 w-8 text-rose-deep" strokeWidth={1.25} />
      <h3 className="font-serif text-xl text-ink">{treatment.name[locale]}</h3>
      <p className="flex-1 text-sm leading-relaxed text-taupe">
        {treatment.shortDescription[locale]}
      </p>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors group-hover:text-rose-deep">
        {t("exploreTreatment")}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
      </span>
    </Link>
  );
}
