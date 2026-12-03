"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { signInSchema, type SignInInput } from "@/src/types/auth";

function getInputClassName(hasError: boolean, extraPaddingRight = false): string {
  const base = `w-full rounded-lg border bg-[#FDFEFF] px-4 py-3 text-sm text-[#142F55] placeholder:text-[#8E9CB2] shadow-2xs transition-colors focus:outline-none focus:ring-2 ${
    extraPaddingRight ? "pr-11" : ""
  }`;
  if (hasError) {
    return `${base} border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20`;
  }
  return `${base} border-[#86B5CB] hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/20`;
}

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (values: SignInInput) => {
    setAuthNotice(null);

    // Simulated authentication request until backend auth endpoint is wired
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 700);
    });

    setSignedInEmail(values.email);
  };

  const handleGoogleSignIn = () => {
    setAuthNotice(
      "La connexion Google sera disponible dès le branchement de l'authentification backend."
    );
  };

  if (signedInEmail) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#86B5CB] bg-[#FDFEFF] p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1D4D8E]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#142F55]">
              Connexion validée
            </h2>
            <p className="text-sm text-[#2D2F4B]/80 leading-relaxed">
              Bienvenue sur Tunaxa,{" "}
              <span className="font-semibold text-[#1D4D8E]">{signedInEmail}</span>.
              Vos identifiants ont été validés avec succès.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#193E74] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D8E]"
          >
            Aller à l&apos;accueil
          </Link>
          <button
            type="button"
            onClick={() => setSignedInEmail(null)}
            className="inline-flex items-center justify-center rounded-lg border border-[#BDC4CE] bg-[#FDFEFF] px-5 py-2.5 text-sm font-semibold text-[#142F55] transition-colors hover:bg-[#E8F2FA] cursor-pointer"
          >
            Changer de compte
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {authNotice ? (
          <div
            role="status"
            className="rounded-lg border border-[#86B5CB] bg-[#EFF5FB] px-4 py-3 text-xs font-medium text-[#142F55]"
          >
            {authNotice}
          </div>
        ) : null}

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="signin-email"
            className="block text-sm font-medium text-[#8E9CB2]"
          >
            Email De votre entreprise
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "signin-email-error" : undefined}
            className={getInputClassName(Boolean(errors.email))}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="signin-email-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        {/* Password with show/hide toggle */}
        <div className="space-y-1.5">
          <label
            htmlFor="signin-password"
            className="block text-sm font-medium text-[#8E9CB2]"
          >
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="signin-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••••••••••••••"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "signin-password-error" : undefined}
              className={getInputClassName(Boolean(errors.password), true)}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-[#8E9CB2] hover:text-[#142F55] focus:outline-none focus:text-[#1D4D8E] cursor-pointer"
            >
              {showPassword ? (
                <Eye className="h-4 w-4" aria-hidden="true" />
              ) : (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password ? (
            <p
              id="signin-password-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.password.message}
            </p>
          ) : null}
        </div>

        {/* Remember me (required by TNX-302 & signInSchema) */}
        <div className="flex items-center justify-between pt-0.5">
          <label
            htmlFor="signin-remember"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#2D2F4B] cursor-pointer select-none"
          >
            <input
              id="signin-remember"
              type="checkbox"
              className="h-4 w-4 rounded border-[#BDC4CE] text-[#193E74] focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer"
              {...register("rememberMe")}
            />
            <span>Remember me</span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-[#F0F9FD] transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Connexion en cours...</span>
            </>
          ) : (
            <span>Sign in</span>
          )}
        </button>
      </form>

      {/* Forgot password link */}
      <p className="text-center text-sm text-[#2D2F4B]/80">
        Forgot your password?{" "}
        <Link
          href="/forgot-password"
          className="font-semibold text-[#1D4D8E] hover:underline focus:outline-none focus:underline"
        >
          Click here.
        </Link>
      </p>

      {/* Divider + Google sign-in */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-[#BDC4CE]/70" />
          <span className="text-xs font-medium text-[#8E9CB2]">Or</span>
          <span className="h-px flex-1 bg-[#BDC4CE]/70" />
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            aria-label="Continuer avec Google"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#BDC4CE]/70 bg-[#FDFEFF] shadow-2xs transition-colors hover:bg-[#E8F2FA] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
