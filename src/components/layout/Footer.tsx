import { useLocale, useTranslations } from "next-intl";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { FacebookIcon, InstagramIcon, TiktokIcon } from "@/components/ui/SocialIcons";
import { site, footerTreatmentSlugs } from "@/lib/data/site";
import { getTreatmentById } from "@/lib/data/treatments";
import type { AppLocale } from "@/i18n/routing";

const quickLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/treatments", key: "treatments" },
  { href: "/pricing", key: "pricing" },
  { href: "/results", key: "results" },
  { href: "/faqs", key: "faqs" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-blush-soft/60">
      <Container className="grid grid-cols-2 gap-12 py-16 md:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
          <Link href="/" className="font-serif text-2xl tracking-tight text-ink">
            Nova <span className="italic text-rose-deep">Aesthetic</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-taupe">
            {t("footer.description")}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-ink transition-colors hover:text-rose-deep"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-ink transition-colors hover:text-rose-deep"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-ink transition-colors hover:text-rose-deep"
            >
              <TiktokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="eyebrow">{t("footer.quickLinks")}</h3>
          {quickLinks.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm text-taupe transition-colors hover:text-ink"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="eyebrow">{t("footer.treatments")}</h3>
          {footerTreatmentSlugs.map((id) => {
            const treatment = getTreatmentById(id);
            if (!treatment) return null;
            return (
              <Link
                key={id}
                href={{
                  pathname: "/treatments/[slug]",
                  params: { slug: treatment.slug[locale] },
                }}
                className="text-sm text-taupe transition-colors hover:text-ink"
              >
                {treatment.name[locale]}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="eyebrow">{t("footer.contact")}</h3>
          <a
            href={site.phoneHref}
            className="flex items-start gap-2.5 text-sm text-taupe transition-colors hover:text-ink"
          >
            <Phone className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-start gap-2.5 text-sm text-taupe transition-colors hover:text-ink"
          >
            <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            {site.email}
          </a>
          <p className="flex items-start gap-2.5 text-sm text-taupe">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>
              {site.address.line1}, {site.address.line2}
              <br />
              {site.address.city} {site.address.postcode}
            </span>
          </p>
          <div className="pt-2">
            <span className="eyebrow mb-2 block">{t("footer.language")}</span>
            <LanguageSwitcher />
          </div>
        </div>
      </Container>

      <div className="border-t border-hairline">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-taupe sm:flex-row">
          <p>{t("footer.copyright", { year })}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-ink">
              {t("footer.privacyPolicy")}
            </Link>
            <Link href="/terms-conditions" className="hover:text-ink">
              {t("footer.termsConditions")}
            </Link>
            <Link href="/cookie-policy" className="hover:text-ink">
              {t("footer.cookiePolicy")}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
