"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import {
  paymentStep2Schema,
  type PaymentStep2Input,
} from "@/src/types/payment";
import {
  calculateCosts,
  formatUsd,
  resolveBillingCycle,
  resolvePlan,
} from "./paymentPlans";

interface PaymentStep2Props {
  initialPlanId?: string;
  initialBilling?: string;
  initialMethod?: string;
}

const COUNTRIES: ReadonlyArray<string> = [
  "Tunisie",
  "France",
  "Belgique",
  "Suisse",
  "Canada",
  "Maroc",
  "Algérie",
  "United States",
  "United Kingdom",
  "Germany",
];

function formatCardNumber(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiryDate(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function getInputClassName(hasError: boolean, extraPaddingRight = false): string {
  const base = `w-full rounded-lg border bg-[#FDFEFF] px-4 py-3 text-sm text-[#142F55] placeholder:text-[#8E9CB2] shadow-2xs transition-colors focus:outline-none focus:ring-2 ${
    extraPaddingRight ? "pr-24" : ""
  }`;
  if (hasError) {
    return `${base} border-[#760007] focus:border-[#760007] focus:ring-[#760007]/20`;
  }
  return `${base} border-[#BDC4CE] hover:border-[#2483B7] focus:border-[#1D4D8E] focus:ring-[#1D4D8E]/20`;
}

export default function PaymentStep2({
  initialPlanId,
  initialBilling,
  initialMethod,
}: PaymentStep2Props) {
  const router = useRouter();
  const { plan } = resolvePlan(initialPlanId);
  const billingCycle = resolveBillingCycle(initialBilling);
  const costs = calculateCosts(plan, billingCycle);
  const methodLabel =
    initialMethod === "bank_transfer" ? "Virement bancaire" : "Carte de crédit";

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PaymentStep2Input>({
    resolver: zodResolver(paymentStep2Schema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      cardholderName: "",
      cardNumber: "",
      expiryDate: "",
      cvc: "",
      billingAddress: "",
      city: "",
      postalCode: "",
      country: "Tunisie",
    },
  });

  const cardNumberValue = useWatch({ control, name: "cardNumber" }) ?? "";
  const expiryValue = useWatch({ control, name: "expiryDate" }) ?? "";

  const handleCardNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(event.target.value);
    setValue("cardNumber", formatted, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handleExpiryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(event.target.value);
    setValue("expiryDate", formatted, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handleCvcChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const numericOnly = event.target.value.replace(/\D/g, "").slice(0, 4);
    setValue("cvc", numericOnly, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const onSubmit = async () => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 450);
    });

    const params = new URLSearchParams({
      plan: plan.id,
      billing: billingCycle,
      method: initialMethod === "bank_transfer" ? "bank_transfer" : "card",
    });

    router.push(`/payment/processing?${params.toString()}`);
  };

  const backToStep1Href = `/payment?plan=${encodeURIComponent(plan.id)}&billing=${billingCycle}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={backToStep1Href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4D8E] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Étape précédente</span>
          </Link>
          <span className="rounded-full border border-[#86B5CB] bg-[#EFF5FB] px-3 py-1 text-xs font-semibold text-[#193E74]">
            Étape 2 / 3 · Paiement sécurisé
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C4D8F]">
          Complete Registration Payment
        </h1>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#86B5CB] bg-[#EFF5FB] px-4 py-3 text-xs sm:text-sm">
        <div>
          <span className="font-bold text-[#142F55]">Tunaxa {plan.name}</span>{" "}
          <span className="text-[#2D2F4B]/75">
            · {billingCycle === "annual" ? "Annuel" : "Mensuel"} · {methodLabel}
          </span>
        </div>
        <span className="font-bold text-[#193E74]">
          Total : {formatUsd(costs.total)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDC4CE]/80 bg-[#FDFEFF] px-3 py-1.5 text-xs font-semibold text-[#142F55]">
          <Lock className="h-3.5 w-3.5 text-[#1D4D8E]" aria-hidden="true" />
          <span>Chiffrement SSL 256 bits</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDC4CE]/80 bg-[#FDFEFF] px-3 py-1.5 text-xs font-semibold text-[#142F55]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2483B7]" aria-hidden="true" />
          <span>Paiement sécurisé Tunaxa</span>
        </span>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-semibold text-[#1C4D8F]">Card information</h2>

        <div className="space-y-1.5">
          <label
            htmlFor="checkout-card-number"
            className="block text-xs font-medium text-[#142F55]"
          >
            Numéro de carte <span className="text-[#760007]">*</span>
          </label>
          <div className="relative">
            <input
              id="checkout-card-number"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              maxLength={19}
              placeholder="1234 5678 9012 3456"
              aria-invalid={Boolean(errors.cardNumber)}
              aria-describedby={
                errors.cardNumber ? "checkout-card-number-error" : undefined
              }
              value={cardNumberValue}
              onChange={handleCardNumberChange}
              className={getInputClassName(Boolean(errors.cardNumber), true)}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center gap-1"
              aria-hidden="true"
            >
              <span className="rounded bg-[#193E74] px-1.5 py-0.5 text-[10px] font-bold text-white">
                VISA
              </span>
              <span className="rounded bg-[#AF6D09] px-1.5 py-0.5 text-[10px] font-bold text-white">
                MC
              </span>
            </div>
          </div>
          {errors.cardNumber ? (
            <p
              id="checkout-card-number-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.cardNumber.message}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-expiry"
              className="block text-xs font-medium text-[#142F55]"
            >
              Date d&apos;expiration <span className="text-[#760007]">*</span>
            </label>
            <input
              id="checkout-expiry"
              type="text"
              inputMode="numeric"
              autoComplete="cc-exp"
              maxLength={5}
              placeholder="MM/AA"
              aria-invalid={Boolean(errors.expiryDate)}
              aria-describedby={
                errors.expiryDate ? "checkout-expiry-error" : undefined
              }
              value={expiryValue}
              onChange={handleExpiryChange}
              className={getInputClassName(Boolean(errors.expiryDate))}
            />
            {errors.expiryDate ? (
              <p
                id="checkout-expiry-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.expiryDate.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-cvc"
              className="block text-xs font-medium text-[#142F55]"
            >
              CVC <span className="text-[#760007]">*</span>
            </label>
            <div className="relative">
              <input
                id="checkout-cvc"
                type="password"
                inputMode="numeric"
                autoComplete="cc-csc"
                maxLength={4}
                placeholder="•••"
                aria-invalid={Boolean(errors.cvc)}
                aria-describedby={errors.cvc ? "checkout-cvc-error" : undefined}
                className={getInputClassName(Boolean(errors.cvc), true)}
                {...register("cvc", { onChange: handleCvcChange })}
              />
              <CreditCard
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E9CB2]"
                aria-hidden="true"
              />
            </div>
            {errors.cvc ? (
              <p
                id="checkout-cvc-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.cvc.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="checkout-holder"
            className="block text-xs font-medium text-[#142F55]"
          >
            Cardholder name <span className="text-[#760007]">*</span>
          </label>
          <input
            id="checkout-holder"
            type="text"
            autoComplete="cc-name"
            placeholder="Full name on card"
            aria-invalid={Boolean(errors.cardholderName)}
            aria-describedby={
              errors.cardholderName ? "checkout-holder-error" : undefined
            }
            className={getInputClassName(Boolean(errors.cardholderName))}
            {...register("cardholderName")}
          />
          {errors.cardholderName ? (
            <p
              id="checkout-holder-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.cardholderName.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 pt-1">
        <h2 className="text-sm font-semibold text-[#1C4D8F]">
          Adresse de facturation
        </h2>

        <div className="space-y-1.5">
          <label
            htmlFor="checkout-address"
            className="block text-xs font-medium text-[#142F55]"
          >
            Adresse <span className="text-[#760007]">*</span>
          </label>
          <input
            id="checkout-address"
            type="text"
            autoComplete="street-address"
            placeholder="12 Avenue de l'Innovation"
            aria-invalid={Boolean(errors.billingAddress)}
            aria-describedby={
              errors.billingAddress ? "checkout-address-error" : undefined
            }
            className={getInputClassName(Boolean(errors.billingAddress))}
            {...register("billingAddress")}
          />
          {errors.billingAddress ? (
            <p
              id="checkout-address-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.billingAddress.message}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-city"
              className="block text-xs font-medium text-[#142F55]"
            >
              Ville <span className="text-[#760007]">*</span>
            </label>
            <input
              id="checkout-city"
              type="text"
              autoComplete="address-level2"
              placeholder="Tunis"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "checkout-city-error" : undefined}
              className={getInputClassName(Boolean(errors.city))}
              {...register("city")}
            />
            {errors.city ? (
              <p
                id="checkout-city-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.city.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-postal"
              className="block text-xs font-medium text-[#142F55]"
            >
              Code postal <span className="text-[#760007]">*</span>
            </label>
            <input
              id="checkout-postal"
              type="text"
              autoComplete="postal-code"
              placeholder="1002"
              aria-invalid={Boolean(errors.postalCode)}
              aria-describedby={
                errors.postalCode ? "checkout-postal-error" : undefined
              }
              className={getInputClassName(Boolean(errors.postalCode))}
              {...register("postalCode")}
            />
            {errors.postalCode ? (
              <p
                id="checkout-postal-error"
                role="alert"
                className="text-xs font-medium text-[#760007]"
              >
                {errors.postalCode.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="checkout-country"
            className="block text-xs font-medium text-[#142F55]"
          >
            Country or region <span className="text-[#760007]">*</span>
          </label>
          <select
            id="checkout-country"
            autoComplete="country-name"
            aria-invalid={Boolean(errors.country)}
            aria-describedby={
              errors.country ? "checkout-country-error" : undefined
            }
            className={getInputClassName(Boolean(errors.country))}
            {...register("country")}
          >
            {COUNTRIES.map((countryName) => (
              <option key={countryName} value={countryName}>
                {countryName}
              </option>
            ))}
          </select>
          {errors.country ? (
            <p
              id="checkout-country-error"
              role="alert"
              className="text-xs font-medium text-[#760007]"
            >
              {errors.country.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Validation des données...</span>
          </>
        ) : (
          <>
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Payer {formatUsd(costs.total)}</span>
          </>
        )}
      </button>
    </form>
  );
}
