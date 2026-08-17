import { useTranslations } from "next-intl";

export function AnnouncementBar() {
  const t = useTranslations();

  return (
    <div className="bg-blush py-2.5 text-center text-[11px] font-medium tracking-[0.16em] text-ink">
      <p className="container-nova">{t("announcementBar")}</p>
    </div>
  );
}
