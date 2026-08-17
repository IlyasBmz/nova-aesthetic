import { useTranslations } from "next-intl";
import { ShieldCheck, Gem, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  { key: "medicalLed", icon: ShieldCheck },
  { key: "premiumProducts", icon: Gem },
  { key: "naturalResults", icon: Leaf },
] as const;

export function TrustPoints() {
  const t = useTranslations("home.trustPoints");

  return (
    <section className="border-b border-hairline bg-white">
      <Container className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {points.map(({ key, icon: Icon }, index) => (
          <Reveal
            key={key}
            delay={index * 100}
            className="flex flex-col items-center gap-3 px-6 py-10 text-center"
          >
            <Icon className="h-7 w-7 text-rose-deep" strokeWidth={1.25} />
            <h3 className="font-serif text-lg text-ink">{t(`${key}.title`)}</h3>
            <p className="max-w-xs text-sm leading-relaxed text-taupe">
              {t(`${key}.description`)}
            </p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
