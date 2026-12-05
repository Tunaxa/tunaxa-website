"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signUpSchema, type SignUpInput } from "@/src/types/auth";

interface PasswordStrength {
  label: "Faible" | "Moyen" | "Fort";
  score: 1 | 2 | 3;
  barColor: string;
  textColor: string;
}

function evaluatePasswordStrength(password: string): PasswordStrength {
  const criteria = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const passedCount = criteria.filter(Boolean).length;

  if (password.length >= 8 && passedCount === 5) {
    return {
      label: "Fort",
      score: 3,
      barColor: "bg-[#1D4D8E]",
      textColor: "text-[#1D4D8E]",
    };
  }

  if (password.length >= 8 && passedCount >= 3) {
    return {
      label: "Moyen",
      score: 2,
      barColor: "bg-[#AF6D09]",
      textColor: "text-[#AF6D09]",
    };
  }

  return {
    label: "Faible",
    score: 1,
    barColor: "bg-[#760007]",
    textColor: "text-[#760007]",
  };
}

function getInputClassName(hasError: boolean, extraPaddingRight = false): string {
  const base = `w-full rounded-lg border bg-[#FDFEFF] px-4 py-3 text-sm text-[#142F55] placeholder:text-[#8E9CB2] shadow-2xs transition-colors focus:outline-none focus:ring-2 ${
    extraPaddingRight ? "pr-11" : ""
  }`;
  if (hasError) {
    return `${base} border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20`;
  }
  return `${base} border-[#BDC4CE] hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/20`;
}

export default function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [googleNotice, setGoogleNotice] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const passwordValue = useWatch({ control, name: "password" }) ?? "";
  const strength = evaluatePasswordStrength(passwordValue);

  const onSubmit = async (values: SignUpInput) => {
    setGoogleNotice(null);

    // Simulated sign-up request until backend registration endpoint is wired
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 700);
    });

    router.push(`/verification?email=${encodeURIComponent(values.email)}`);
  };

  const handleGoogleSignUp = () => {
    setGoogleNotice(
      "L'inscription avec Google sera disponible dès le branchement de l'authentification backend."
    );
  };

  return (
    <div className="space-y-5">
      <h1 className="text-center text-2xl sm:text-3xl font-bold tracking-tight text-[#193E74]">
        Créer un compte
      </h1>

      {/* Google sign-up button (Figma Make an account) */}
      <button
        type="button"
        onClick={handleGoogleSignUp}
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-lg border border-[#BDC4CE] bg-[#FDFEFF] px-4 py-3 text-sm font-medium text-[#142F55] shadow-2xs transition-colors hover:bg-[#E8F2FA] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer"
      >
        <span>Créer un compte avec Google</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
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

      {googleNotice ? (
        <div
          role="status"
          className="rounded-lg border border-[#86B5CB] bg-[#EFF5FB] px-4 py-2.5 text-xs font-medium text-[#142F55]"
        >
          {googleNotice}
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-[#BDC4CE]/70" />
        <span className="text-xs font-medium text-[#8E9CB2]">Or</span>
        <span className="h-px flex-1 bg-[#BDC4CE]/70" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="signup-email"
            className="block text-xs font-medium text-[#8E9CB2]"
          >
            Email <span className="text-[#760007]">*</span>
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address."
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "signup-email-error" : undefined}
            className={getInputClassName(Boolean(errors.email))}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="signup-email-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        {/* First name & Last name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="signup-firstname"
              className="block text-xs font-medium text-[#8E9CB2]"
            >
              Prénom <span className="text-[#760007]">*</span>
            </label>
            <input
              id="signup-firstname"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={
                errors.firstName ? "signup-firstname-error" : undefined
              }
              className={getInputClassName(Boolean(errors.firstName))}
              {...register("firstName")}
            />
            {errors.firstName ? (
              <p
                id="signup-firstname-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.firstName.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="signup-lastname"
              className="block text-xs font-medium text-[#8E9CB2]"
            >
              Nom <span className="text-[#760007]">*</span>
            </label>
            <input
              id="signup-lastname"
              type="text"
              autoComplete="family-name"
              placeholder="Last name"
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={
                errors.lastName ? "signup-lastname-error" : undefined
              }
              className={getInputClassName(Boolean(errors.lastName))}
              {...register("lastName")}
            />
            {errors.lastName ? (
              <p
                id="signup-lastname-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.lastName.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Password + strength indicator */}
        <div className="space-y-1.5">
          <label
            htmlFor="signup-password"
            className="block text-xs font-medium text-[#8E9CB2]"
          >
            Password <span className="text-[#760007]">*</span>
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••••••••••••••"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "signup-password-error" : undefined
              }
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

          {passwordValue.length > 0 ? (
            <div className="space-y-1 pt-0.5">
              <div
                role="progressbar"
                aria-label="Force du mot de passe"
                aria-valuemin={1}
                aria-valuemax={3}
                aria-valuenow={strength.score}
                className="grid grid-cols-3 gap-1.5"
              >
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 rounded-full transition-colors ${
                      step <= strength.score ? strength.barColor : "bg-[#BDC4CE]/50"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-[#2D2F4B]/80">
                Force du mot de passe :{" "}
                <span className={`font-semibold ${strength.textColor}`}>
                  {strength.label}
                </span>
              </p>
            </div>
          ) : null}

          {errors.password ? (
            <p
              id="signup-password-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.password.message}
            </p>
          ) : null}
        </div>

        {/* Confirm password */}
        <div className="space-y-1.5">
          <label
            htmlFor="signup-confirm-password"
            className="block text-xs font-medium text-[#8E9CB2]"
          >
            Confirmer le mot de passe <span className="text-[#760007]">*</span>
          </label>
          <div className="relative">
            <input
              id="signup-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••••••••••••••"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "signup-confirm-password-error" : undefined
              }
              className={getInputClassName(Boolean(errors.confirmPassword), true)}
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Masquer la confirmation du mot de passe"
                  : "Afficher la confirmation du mot de passe"
              }
              aria-pressed={showConfirmPassword}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-[#8E9CB2] hover:text-[#142F55] focus:outline-none focus:text-[#1D4D8E] cursor-pointer"
            >
              {showConfirmPassword ? (
                <Eye className="h-4 w-4" aria-hidden="true" />
              ) : (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.confirmPassword ? (
            <p
              id="signup-confirm-password-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        {/* Terms acceptance */}
        <div className="space-y-1 pt-0.5">
          <label
            htmlFor="signup-terms"
            className="flex items-start gap-2.5 text-xs text-[#2D2F4B]/90 leading-relaxed cursor-pointer select-none"
          >
            <input
              id="signup-terms"
              type="checkbox"
              aria-invalid={Boolean(errors.acceptTerms)}
              aria-describedby={
                errors.acceptTerms ? "signup-terms-error" : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#BDC4CE] text-[#193E74] focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer"
              {...register("acceptTerms")}
            />
            <span>
              J&apos;accepte les conditions d&apos;utilisation et la politique de
              confidentialité de Tunaxa.
            </span>
          </label>
          {errors.acceptTerms ? (
            <p
              id="signup-terms-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.acceptTerms.message}
            </p>
          ) : null}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Création du compte...</span>
            </>
          ) : (
            <span>Make an account</span>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-[#2D2F4B]/80">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-[#1D4D8E] hover:underline focus:outline-none focus:underline"
        >
          Log in.
        </Link>
      </p>
    </div>
  );
}
