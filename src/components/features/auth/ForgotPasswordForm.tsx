"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, MailCheck, RotateCcw } from "lucide-react";
import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "@/src/types/auth";

function getInputClassName(hasError: boolean): string {
  const base =
    "w-full rounded-lg border bg-[#FDFEFF] px-4 py-3 text-sm text-[#142F55] placeholder:text-[#8E9CB2] shadow-2xs transition-colors focus:outline-none focus:ring-2";
  if (hasError) {
    return `${base} border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20`;
  }
  return `${base} border-[#BDC4CE] hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/20`;
}

export default function ForgotPasswordForm() {
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordInput) => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 700);
    });

    setSentEmail(values.email);
  };

  const handleResetRequest = () => {
    setSentEmail(null);
    reset();
  };

  if (sentEmail) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#86B5CB] bg-[#FDFEFF] p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1D4D8E]">
            <MailCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold text-[#193E74]">
              Email de réinitialisation envoyé
            </h1>
            <p className="text-sm text-[#2D2F4B]/85 leading-relaxed">
              Si un compte Tunaxa est associé à{" "}
              <span className="font-semibold text-[#1D4D8E]">{sentEmail}</span>,
              vous recevrez dans quelques instants un lien pour réinitialiser
              votre mot de passe.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#BDC4CE]/60 bg-[#F3F9FD] p-4 text-xs sm:text-sm text-[#2D2F4B]/90 space-y-1.5">
          <p className="font-semibold text-[#142F55]">Instructions :</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Ouvrez votre boîte de réception et cliquez sur le lien reçu.</li>
            <li>
              Pensez à vérifier votre dossier courrier indésirable (spam) si
              l&apos;e-mail n&apos;apparaît pas.
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/sign-in"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour à Sign In</span>
          </Link>

          <button
            type="button"
            onClick={handleResetRequest}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#BDC4CE] bg-[#FDFEFF] px-5 py-3 text-sm font-semibold text-[#142F55] transition-colors hover:bg-[#E8F2FA] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Utiliser une autre adresse</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-center text-2xl sm:text-4xl font-bold tracking-tight text-[#193E74]">
          Forgot Password
        </h1>
        <p className="text-sm sm:text-base text-[#2D2F4B]/85 leading-relaxed">
          Enter your email address, and we&apos;ll send you a link to reset your
          password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="block text-xs font-medium text-[#8E9CB2]"
          >
            Email <span className="text-[#760007]">*</span>
          </label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address."
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "forgot-email-error" : undefined}
            className={getInputClassName(Boolean(errors.email))}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="forgot-email-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Envoi en cours...</span>
            </>
          ) : (
            <span>Next</span>
          )}
        </button>
      </form>

      <div className="text-center">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4D8E] hover:underline focus:outline-none focus:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à Sign In</span>
        </Link>
      </div>
    </div>
  );
}
