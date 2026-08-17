import { useTranslations } from "next-intl";
import { whatsappUrl } from "@/lib/data/site";

function WhatsAppGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
      <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.379.7 4.593 1.903 6.454L4 29l7.72-1.867A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75a9.7 9.7 0 0 1-4.95-1.354l-.355-.21-4.583 1.108 1.127-4.47-.232-.366A9.69 9.69 0 0 1 5.75 15c0-5.652 4.6-10.25 10.254-10.25S26.25 9.348 26.25 15 20.658 24.75 16.004 24.75Zm5.63-7.47c-.308-.154-1.822-.899-2.104-1.001-.283-.103-.489-.154-.695.154-.206.309-.797 1.001-.978 1.207-.18.206-.36.232-.669.077-.309-.154-1.303-.48-2.482-1.53-.918-.818-1.538-1.828-1.718-2.137-.18-.309-.02-.476.135-.63.14-.14.309-.36.463-.54.154-.18.206-.309.309-.514.103-.206.051-.386-.026-.54-.077-.154-.695-1.675-.953-2.294-.251-.604-.507-.522-.696-.532l-.593-.01c-.206 0-.54.077-.823.386-.283.309-1.08 1.055-1.08 2.575s1.106 2.988 1.26 3.194c.154.206 2.177 3.324 5.276 4.66.737.318 1.312.508 1.76.65.739.235 1.412.202 1.944.122.593-.089 1.822-.745 2.079-1.464.257-.72.257-1.336.18-1.464-.077-.128-.283-.206-.591-.36Z" />
    </svg>
  );
}

export function WhatsAppFloatingButton() {
  const t = useTranslations("common");

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("contactUsWhatsapp")}
      className="whatsapp-fab fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      {/* subtle outer ring, low opacity */}
      <span className="pointer-events-none absolute -inset-2.5 rounded-full border border-[#25D366]/25" />

      {/* breathing glow layer, separate from the surface so hover/active never fight the animation */}
      <span className="whatsapp-fab-glow pointer-events-none absolute -inset-1 rounded-full bg-[#25D366] blur-md" />

      {/* button surface */}
      <span className="whatsapp-fab-surface relative flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#25D366]/80 bg-[radial-gradient(circle_at_35%_30%,#1a1a1a,#050505)] shadow-[inset_0_0_10px_rgba(37,211,102,0.28)]">
        <WhatsAppGlyph className="h-[27px] w-[27px] text-[#25D366]" />
      </span>
    </a>
  );
}
