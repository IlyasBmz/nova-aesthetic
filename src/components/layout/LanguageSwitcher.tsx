"use client";

import { useParams } from "next/navigation";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales, type AppLocale } from "@/i18n/routing";
import { getTreatmentBySlug } from "@/lib/data/treatments";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const params = useParams();
  const activeLocale = useLocale() as AppLocale;

  function hrefFor(targetLocale: AppLocale) {
    if (pathname === "/treatments/[slug]" && typeof params.slug === "string") {
      const treatment = getTreatmentBySlug(activeLocale, params.slug);
      if (treatment) {
        return {
          pathname: "/treatments/[slug]" as const,
          params: { slug: treatment.slug[targetLocale] },
        };
      }
    }
    return { pathname, params } as Parameters<typeof Link>[0]["href"];
  }

  return (
    <div className={cn("flex items-center gap-1 text-xs font-semibold tracking-wide", className)}>
      {locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-1">
          {index > 0 ? <span className="text-hairline" aria-hidden>|</span> : null}
          <Link
            href={hrefFor(locale)}
            locale={locale}
            aria-current={activeLocale === locale ? "true" : undefined}
            className={cn(
              "px-1 uppercase transition-colors hover:text-rose-deep",
              activeLocale === locale ? "text-ink" : "text-taupe"
            )}
          >
            {locale}
          </Link>
        </span>
      ))}
    </div>
  );
}
