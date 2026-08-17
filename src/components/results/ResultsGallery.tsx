"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { cn } from "@/lib/utils";
import { results } from "@/lib/data/results";
import type { AppLocale } from "@/i18n/routing";

export function ResultsGallery() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("resultsPage");
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = new Map<string, string>();
    results.forEach((result) => {
      unique.set(result.category.en, result.category[locale]);
    });
    return Array.from(unique.entries());
  }, [locale]);

  const filtered =
    active === "all" ? results : results.filter((r) => r.category.en === active);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={cn(
            "border px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
            active === "all"
              ? "border-ink bg-ink text-white"
              : "border-hairline text-ink hover:border-ink"
          )}
        >
          {t("filterAll")}
        </button>
        {categories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActive(key)}
            className={cn(
              "border px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
              active === key
                ? "border-ink bg-ink text-white"
                : "border-hairline text-ink hover:border-ink"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((result) => (
          <div key={result.id} className="flex flex-col gap-3 border border-hairline bg-white">
            <div className="img-zoom relative h-72 overflow-hidden">
              <ClinicImage image={result.image} width={500} height={620} className="h-full w-full" />
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="eyebrow">{result.category[locale]}</span>
              <h3 className="font-serif text-lg text-ink">{result.treatment[locale]}</h3>
              <p className="text-sm leading-relaxed text-taupe">{result.description[locale]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
