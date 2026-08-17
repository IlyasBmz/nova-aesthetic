"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ExternalButtonLink } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/data/site";

interface NavItem {
  href: React.ComponentProps<typeof Link>["href"];
  key: string;
}

export function MobileNav({ navItems }: { navItems: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const overlay = (
    <div
      className={cn(
        "fixed inset-0 z-[60] flex h-dvh flex-col overflow-y-auto bg-ivory transition-opacity duration-300",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <div className="container-nova flex h-20 shrink-0 items-center justify-between border-b border-hairline">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-serif text-2xl tracking-tight text-ink"
        >
          Nova <span className="italic text-rose-deep">Aesthetic</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t("nav.closeMenu")}
          className="p-2 text-ink"
        >
          <X className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="container-nova flex flex-col gap-1 py-10" aria-label="Mobile">
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={() => setOpen(false)}
            className="border-b border-hairline py-4 font-serif text-2xl text-ink"
          >
            {t(`nav.${item.key}`)}
          </Link>
        ))}
      </nav>

      <div className="container-nova mt-auto flex flex-col gap-6 py-8">
        <LanguageSwitcher />
        <ExternalButtonLink
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          className="w-full"
          onClick={() => setOpen(false)}
        >
          {t("nav.bookConsultation")}
        </ExternalButtonLink>
      </div>
    </div>
  );

  return (
    <div className="flex items-center lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("nav.openMenu")}
        aria-expanded={open}
        className="p-2 text-ink"
      >
        <Menu className="h-6 w-6" strokeWidth={1.5} />
      </button>

      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
