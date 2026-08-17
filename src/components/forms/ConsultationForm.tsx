"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { TextField, SelectField, TextareaField } from "./FormField";
import { Button } from "@/components/ui/Button";
import { treatments } from "@/lib/data/treatments";
import type { AppLocale } from "@/i18n/routing";

interface ConsultationFormProps {
  submitLabel: string;
  successHeading: string;
  successDescription: string;
}

export function ConsultationForm({
  submitLabel,
  successHeading,
  successDescription,
}: ConsultationFormProps) {
  const t = useTranslations("form");
  const locale = useLocale() as AppLocale;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError(t("requiredField"));
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 border border-hairline bg-white px-8 py-16 text-center">
        <Check className="h-10 w-10 text-rose-deep" strokeWidth={1.5} />
        <h3 className="font-serif text-2xl text-ink">{successHeading}</h3>
        <p className="max-w-sm text-sm text-taupe">{successDescription}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 border border-hairline bg-white p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TextField label={t("firstName")} name="firstName" required autoComplete="given-name" />
        <TextField label={t("lastName")} name="lastName" required autoComplete="family-name" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TextField label={t("email")} name="email" type="email" required autoComplete="email" />
        <TextField label={t("phone")} name="phone" type="tel" required autoComplete="tel" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <SelectField label={t("treatmentInterest")} name="treatment" defaultValue="">
          <option value="" disabled>
            {t("selectTreatment")}
          </option>
          {treatments.map((treatment) => (
            <option key={treatment.id} value={treatment.name[locale]}>
              {treatment.name[locale]}
            </option>
          ))}
        </SelectField>
        <TextField label={t("preferredDate")} name="preferredDate" type="date" />
      </div>
      <TextareaField label={t("messageOptional")} name="message" />

      {error ? <p className="text-sm text-rose-deep">{error}</p> : null}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="self-start">
        {status === "submitting" ? t("submitting") : submitLabel}
      </Button>
    </form>
  );
}
