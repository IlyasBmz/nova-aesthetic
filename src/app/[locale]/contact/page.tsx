import type { Metadata } from "next";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { WhatsAppCta } from "@/components/forms/WhatsAppCta";
import { site } from "@/lib/data/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return {
    title: t("heading"),
    description: t("description"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const common = await getTranslations({ locale, namespace: "common" });
  const footer = await getTranslations({ locale, namespace: "footer" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("heading")} description={t("description")} align="left" />

      <section className="py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="mb-6 font-serif text-2xl text-ink">{t("formTitle")}</h2>
            <ConsultationForm
              submitLabel={common("requestConsultation")}
              successHeading={t("success.heading")}
              successDescription={t("success.description")}
            />
          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-8">
            <div>
              <h2 className="mb-6 font-serif text-2xl text-ink">{t("detailsTitle")}</h2>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink">
                      {t("addressTitle")}
                    </p>
                    <p className="text-sm text-taupe">
                      {site.address.line1}, {site.address.line2}
                      <br />
                      {site.address.city} {site.address.postcode}
                    </p>
                  </div>
                </div>
                <a href={site.phoneHref} className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink">
                      {t("phoneTitle")}
                    </p>
                    <p className="text-sm text-taupe">{site.phone}</p>
                  </div>
                </a>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink">
                      {t("emailTitle")}
                    </p>
                    <p className="text-sm text-taupe">{site.email}</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink">
                      {t("hoursTitle")}
                    </p>
                    <p className="text-sm text-taupe">{footer("openingHoursValue")}</p>
                  </div>
                </div>
              </div>
            </div>

            <WhatsAppCta />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-hairline">
        <Container className="py-16 lg:py-20">
          <h2 className="mb-6 font-serif text-2xl text-ink">{t("mapTitle")}</h2>
          <div className="h-96 w-full overflow-hidden border border-hairline">
            <iframe
              src={site.mapEmbedSrc}
              title={t("mapTitle")}
              className="h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
