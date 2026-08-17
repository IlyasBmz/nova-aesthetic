import type { MetadataRoute } from "next";
import { site } from "@/lib/data/site";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { treatments } from "@/lib/data/treatments";

const staticPathnames = [
  "/",
  "/about",
  "/treatments",
  "/pricing",
  "/results",
  "/faqs",
  "/contact",
  "/book-consultation",
  "/aftercare",
  "/privacy-policy",
  "/terms-conditions",
  "/cookie-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const pathname of staticPathnames) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${site.url}${getPathname({ locale, href: pathname })}`,
        lastModified: new Date(),
      });
    }
  }

  for (const treatment of treatments) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${site.url}${getPathname({
          locale,
          href: { pathname: "/treatments/[slug]", params: { slug: treatment.slug[locale] } },
        })}`,
        lastModified: new Date(),
      });
    }
  }

  return entries;
}
