"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, RefreshCw } from "lucide-react";
import { otpSchema, type OtpInput } from "@/src/types/auth";
import AuthOtpIllustration from "./AuthOtpIllustration";
import AuthSuccessIllustration from "./AuthSuccessIllustration";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;
const REDIRECT_DELAY_SECONDS = 8;

interface VerificationFlowProps {
  initialEmail?: string;
}

export default function VerificationFlow({ initialEmail }: VerificationFlowProps) {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState<number>(RESEND_COOLDOWN_SECONDS);
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [redirectSeconds, setRedirectSeconds] = useState<number>(REDIRECT_DELAY_SECONDS);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const {
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<OtpInput>({
    resolver: zodResolver(otpSchema),
    mode: "onSubmit",
    defaultValues: {
      code: "",
    },
  });

  useEffect(() => {
    if (isVerified || secondsLeft <= 0) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isVerified, secondsLeft]);

  useEffect(() => {
    if (!isVerified) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRedirectSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isVerified]);

  useEffect(() => {
    if (isVerified && redirectSeconds === 0) {
      router.push("/pricing");
    }
  }, [isVerified, redirectSeconds, router]);

  const syncFormCode = (nextDigits: string[]) => {
    const joined = nextDigits.join("");
    setValue("code", joined, { shouldDirty: true, shouldValidate: false });
    if (joined.length === OTP_LENGTH) {
      clearErrors("code");
    }
  };

  const focusBox = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(OTP_LENGTH - 1, index));
    inputRefs.current[clampedIndex]?.focus();
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const numericOnly = rawValue.replace(/\D/g, "");

    if (numericOnly.length > 1) {
      const nextDigits = [...digits];
      for (let offset = 0; offset < numericOnly.length && index + offset < OTP_LENGTH; offset++) {
        nextDigits[index + offset] = numericOnly[offset] ?? "";
      }
      setDigits(nextDigits);
      syncFormCode(nextDigits);
      focusBox(Math.min(OTP_LENGTH - 1, index + numericOnly.length));
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = numericOnly;
    setDigits(nextDigits);
    syncFormCode(nextDigits);

    if (numericOnly && index < OTP_LENGTH - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      const nextDigits = [...digits];

      if (nextDigits[index]) {
        nextDigits[index] = "";
        setDigits(nextDigits);
        syncFormCode(nextDigits);
        return;
      }

      if (index > 0) {
        nextDigits[index - 1] = "";
        setDigits(nextDigits);
        syncFormCode(nextDigits);
        focusBox(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
      return;
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedDigits) {
      return;
    }

    const nextDigits = Array<string>(OTP_LENGTH).fill("");
    for (let i = 0; i < pastedDigits.length; i++) {
      nextDigits[i] = pastedDigits[i] ?? "";
    }

    setDigits(nextDigits);
    syncFormCode(nextDigits);
    focusBox(Math.min(OTP_LENGTH - 1, pastedDigits.length - 1));
  };

  const handleResendCode = () => {
    if (secondsLeft > 0) {
      return;
    }
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    setResendNotice("Un nouveau code de vérification vient d'être envoyé.");
    focusBox(0);
  };

  const onSubmit = async () => {
    setResendNotice(null);

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 700);
    });

    setIsVerified(true);
  };

  if (isVerified) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-3xl text-center space-y-6 py-4"
      >
        <AuthSuccessIllustration />

        <div className="space-y-4">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#193E74]">
            Your account has been successfully created.
          </h1>
          <p className="text-sm sm:text-base text-[#2D2F4B]/90 leading-relaxed max-w-2xl mx-auto">
            Your TUNAXA account is now active and secure. Explore a connected
            ecosystem of powerful business tools designed to simplify your
            operations and help your business grow.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-lg bg-[#193E74] px-7 py-3.5 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40"
          >
            View Pricing Plans
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex items-center justify-center rounded-lg border border-[#BDC4CE] bg-[#FDFEFF] px-6 py-3.5 text-sm font-semibold text-[#142F55] transition-colors hover:bg-[#E8F2FA]"
          >
            Se connecter
          </Link>
        </div>

        <p className="text-xs text-[#8E9CB2]">
          Redirection automatique vers les offres dans {redirectSeconds} s...
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="order-2 lg:order-1 lg:col-span-6 flex items-center justify-center">
        <AuthOtpIllustration />
      </div>

      <div className="order-1 lg:order-2 lg:col-span-6 max-w-lg w-full mx-auto space-y-6">
        <div className="text-center space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#193E74]">
            Enter the verification code.
          </h1>
          <p className="text-sm sm:text-base text-[#2D2F4B]/85 leading-relaxed">
            A verification code has been set up to be sent to{" "}
            <span className="block font-bold text-[#193E74]">
              {initialEmail || "votre adresse e-mail"}.
            </span>
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div className="space-y-2">
            <div
              role="group"
              aria-label="Code de vérification à 6 chiffres"
              className="grid grid-cols-6 gap-2 sm:gap-3"
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={1}
                  value={digit}
                  aria-label={`Chiffre ${index + 1} sur ${OTP_LENGTH}`}
                  aria-invalid={Boolean(errors.code)}
                  onChange={(event) => handleDigitChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={handlePaste}
                  onFocus={(event) => event.currentTarget.select()}
                  className={`h-12 sm:h-14 w-full rounded-lg border bg-[#FDFEFF] text-center text-lg sm:text-xl font-bold text-[#142F55] shadow-2xs transition-colors focus:outline-none focus:ring-2 ${
                    errors.code
                      ? "border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20"
                      : "border-[#193E74]/60 hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/25"
                  }`}
                />
              ))}
            </div>

            {errors.code ? (
              <p
                role="alert"
                className="text-center text-xs font-medium text-[#760007]"
              >
                {errors.code.message}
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
                <span>Vérification en cours...</span>
              </>
            ) : (
              <span>Next</span>
            )}
          </button>
        </form>

        <div className="text-center space-y-2">
          <button
            type="button"
            disabled={secondsLeft > 0}
            onClick={handleResendCode}
            className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4D8E] hover:underline disabled:text-[#8E9CB2] disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {secondsLeft > 0
                ? `Renvoyer le code dans ${secondsLeft} s`
                : "Renvoyer le code"}
            </span>
          </button>

          {resendNotice ? (
            <p role="status" className="text-xs font-medium text-[#1D4D8E]">
              {resendNotice}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
