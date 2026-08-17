import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ExternalButtonLink } from "@/components/ui/Button";
import { AnnouncementBar } from "./AnnouncementBar";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { whatsappUrl } from "@/lib/data/site";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/treatments", key: "treatments" },
  { href: "/pricing", key: "pricing" },
  { href: "/results", key: "results" },
  { href: "/faqs", key: "faqs" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations();

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ivory/90 backdrop-blur-md">
      <AnnouncementBar />
      <div className="container-nova flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 font-serif text-2xl tracking-tight text-ink">
          Nova <span className="italic text-rose-deep">Aesthetic</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="link-underline font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-ink"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher />
          <ExternalButtonLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="md">
            {t("nav.bookConsultation")}
          </ExternalButtonLink>
        </div>

        <MobileNav navItems={navItems} />
      </div>
    </header>
  );
}
