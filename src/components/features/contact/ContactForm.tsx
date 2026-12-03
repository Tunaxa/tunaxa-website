"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, Phone, Printer, RotateCcw } from "lucide-react";
import { contactSchema, type ContactInput } from "@/src/types/contact";

const INQUIRY_TOPICS: ReadonlyArray<{ label: string; colSpan: string }> = [
  { label: "Enterprise Sales", colSpan: "sm:col-span-2" },
  { label: "Custom Engineering", colSpan: "sm:col-span-2" },
  { label: "Product Support", colSpan: "sm:col-span-2" },
  { label: "Partnership", colSpan: "sm:col-span-3" },
  { label: "General Inquiry", colSpan: "sm:col-span-3" },
];

const CONTACT_CHANNELS = {
  phone: "03 5432 1234",
  fax: "03 5432 1234",
  email: "contact@tunaxa.com",
} as const;

interface ContactApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}

function getFieldClassName(hasError: boolean): string {
  const base =
    "w-full rounded-lg border bg-[#FDFEFF] px-4 py-3 text-sm text-[#142F55] placeholder:text-[#8E9CB2] shadow-2xs transition-colors focus:outline-none focus:ring-2";
  if (hasError) {
    return `${base} border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20`;
  }
  return `${base} border-[#E2E8F0] hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/20`;
}

export default function ContactForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ContactInput | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      subject: "Enterprise Sales",
      message: "",
    },
  });

  const selectedSubject = useWatch({ control, name: "subject" });
  const messageValue = useWatch({ control, name: "message" }) ?? "";

  const handleSelectTopic = (topic: string) => {
    setValue("subject", topic, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const onSubmit = async (values: ContactInput) => {
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Impossible d'envoyer votre message pour le moment."
        );
      }

      setSubmittedData(values);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Une erreur inattendue est survenue. Veuillez réessayer.";
      setSubmitError(errorMessage);
    }
  };

  const handleSendAnother = () => {
    setSubmittedData(null);
    setSubmitError(null);
    reset();
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#86B5CB] bg-[#FDFEFF] p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1D4D8E]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#142F55]">
              Message envoyé avec succès
            </h2>
            <p className="text-sm text-[#2D2F4B]/80 leading-relaxed">
              Merci <span className="font-semibold">{submittedData.name}</span>.
              Votre demande concernant{" "}
              <span className="font-semibold text-[#1D4D8E]">
                {submittedData.subject}
              </span>{" "}
              a bien été transmise. Notre équipe vous répondra à{" "}
              <span className="font-medium">{submittedData.email}</span> sous 24 heures.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#BDC4CE]/60 bg-[#F3F9FD] p-4 text-xs text-[#2D2F4B] space-y-1.5">
          <div className="flex justify-between gap-4">
            <span className="text-[#8E9CB2]">Sujet</span>
            <span className="font-semibold text-right">{submittedData.subject}</span>
          </div>
          {submittedData.company ? (
            <div className="flex justify-between gap-4">
              <span className="text-[#8E9CB2]">Entreprise</span>
              <span className="font-medium text-right">{submittedData.company}</span>
            </div>
          ) : null}
          <div className="flex justify-between gap-4">
            <span className="text-[#8E9CB2]">E-mail</span>
            <span className="font-medium text-right">{submittedData.email}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSendAnother}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Envoyer un autre message</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
        {submitError ? (
          <div
            role="alert"
            className="rounded-lg border border-[#760007]/30 bg-[#760007]/5 px-4 py-3 text-sm text-[#760007]"
          >
            {submitError}
          </div>
        ) : null}

        {/* 5 Inquiry Pills (3 on row 1, 2 wider on row 2 — Figma Let's Connect) */}
        <div className="space-y-1.5 pb-1">
          <div
            role="group"
            aria-label="Sujet de votre demande"
            className="grid grid-cols-1 sm:grid-cols-6 gap-2.5"
          >
            {INQUIRY_TOPICS.map(({ label, colSpan }) => {
              const isSelected = selectedSubject === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTopic(label)}
                  className={`${colSpan} rounded-lg px-3 py-3 text-sm font-semibold text-center transition-all focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 cursor-pointer ${
                    isSelected
                      ? "bg-[#193E74] text-white shadow-xs"
                      : "border border-[#BDC4CE] bg-[#FDFEFF] text-[#142F55] hover:border-[#1D4D8E] hover:bg-[#E8F2FA]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {errors.subject ? (
            <p role="alert" className="text-xs font-medium text-[#760007]">
              {errors.subject.message}
            </p>
          ) : null}
        </div>

        {/* Name */}
        <div className="space-y-1">
          <label htmlFor="contact-name" className="sr-only">
            Nom complet
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={getFieldClassName(Boolean(errors.name))}
            {...register("name")}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label htmlFor="contact-email" className="sr-only">
            Adresse e-mail
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={getFieldClassName(Boolean(errors.email))}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        {/* Company (optional, supported by /api/contact) */}
        <div className="space-y-1">
          <label htmlFor="contact-company" className="sr-only">
            Entreprise (optionnel)
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder="Company (optional)"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            className={getFieldClassName(Boolean(errors.company))}
            {...register("company")}
          />
          {errors.company ? (
            <p
              id="contact-company-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.company.message}
            </p>
          ) : null}
        </div>

        {/* Message */}
        <div className="space-y-1">
          <label htmlFor="contact-message" className="sr-only">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Message"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`${getFieldClassName(Boolean(errors.message))} min-h-[112px] resize-y`}
            {...register("message")}
          />
          <div className="flex items-center justify-between gap-2">
            {errors.message ? (
              <p
                id="contact-message-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.message.message}
              </p>
            ) : (
              <span />
            )}
            <span className="text-[11px] text-[#8E9CB2]">
              {messageValue.length} / 2000
            </span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Envoi en cours...</span>
            </>
          ) : (
            <span>Send</span>
          )}
        </button>
      </form>

      {/* Bottom Contact Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
        <div className="flex items-center gap-2.5">
          <Phone className="h-5 w-5 shrink-0 text-[#142F55]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#142F55]">
              PHONE
            </p>
            <p className="text-xs font-semibold text-[#1D4D8E] truncate">
              {CONTACT_CHANNELS.phone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Printer className="h-5 w-5 shrink-0 text-[#142F55]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#142F55]">
              FAX
            </p>
            <p className="text-xs font-semibold text-[#1D4D8E] truncate">
              {CONTACT_CHANNELS.fax}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Mail className="h-5 w-5 shrink-0 text-[#142F55]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#142F55]">
              EMAIL
            </p>
            <a
              href={`mailto:${CONTACT_CHANNELS.email}`}
              className="text-xs font-semibold text-[#1D4D8E] hover:underline truncate block"
            >
              {CONTACT_CHANNELS.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
