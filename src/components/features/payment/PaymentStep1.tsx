"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Building2, CreditCard, Loader2 } from "lucide-react";
import {
  paymentStep1Schema,
  type PaymentMethod,
  type PaymentStep1Input,
} from "@/src/types/payment";
import {
  VAT_RATE,
  calculateCosts,
  formatUsd,
  resolveBillingCycle,
  resolvePlan,
} from "./paymentPlans";

interface PaymentStep1Props {
  initialPlanId?: string;
  initialBilling?: string;
}

const PAYMENT_OPTIONS: ReadonlyArray<{
  id: PaymentMethod;
  label: string;
  caption: string;
  icon: "card" | "bank";
}> = [
  {
    id: "card",
    label: "Carte de crédit",
    caption: "Visa, Mastercard, American Express",
    icon: "card",
  },
  {
    id: "bank_transfer",
    label: "Virement bancaire",
    caption: "SEPA / SWIFT professionnel",
    icon: "bank",
  },
];

export default function PaymentStep1({
  initialPlanId,
  initialBilling,
}: PaymentStep1Props) {
  const router = useRouter();
  const { plan, isDemo } = resolvePlan(initialPlanId);
  const billingCycle = resolveBillingCycle(initialBilling);
  const costs = calculateCosts(plan, billingCycle);

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PaymentStep1Input>({
    resolver: zodResolver(paymentStep1Schema),
    mode: "onChange",
    defaultValues: {
      planId: plan.id,
      billingCycle,
    },
  });

  const selectedMethod = useWatch({ control, name: "paymentMethod" });
  const isMethodSelected =
    selectedMethod === "card" || selectedMethod === "bank_transfer";

  const handleSelectMethod = (method: PaymentMethod) => {
    setValue("paymentMethod", method, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const onSubmit = async (values: PaymentStep1Input) => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 400);
    });

    const params = new URLSearchParams({
      plan: values.planId,
      billing: values.billingCycle,
      method: values.paymentMethod,
    });

    router.push(`/payment/checkout?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="space-y-2 text-center lg:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C4D8F]">
          Complete Registration Payment
        </h1>
        <p className="text-sm text-[#2D2F4B]/80">
          Vérifiez le récapitulatif de votre commande et choisissez votre moyen
          de paiement.
        </p>
      </div>

      <div className="rounded-xl border border-[#BDC4CE] bg-[#FDFEFF] p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#BDC4CE]/50 pb-3">
          <div>
            <p className="text-xs font-medium text-[#8E9CB2]">Offre sélectionnée</p>
            <p className="text-base font-bold text-[#142F55]">
              Tunaxa {plan.name}{" "}
              <span className="text-xs font-medium text-[#8E9CB2]">
                ({billingCycle === "annual" ? "Annuel" : "Mensuel"})
              </span>
            </p>
          </div>
          {isDemo ? (
            <span className="rounded-md bg-[#E8F2FA] px-2.5 py-1 text-xs font-semibold text-[#1D4D8E]">
              Démo
            </span>
          ) : null}
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between text-[#2D2F4B]">
            <span>Sous-total</span>
            <span className="font-semibold text-[#142F55]">
              {formatUsd(costs.subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#2D2F4B]">
            <span>TVA ({Math.round(VAT_RATE * 100)} %)</span>
            <span className="font-semibold text-[#142F55]">
              {formatUsd(costs.vatAmount)}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-[#BDC4CE]/50 pt-2.5 text-base font-bold text-[#193E74]">
            <span>Total</span>
            <span>{formatUsd(costs.total)}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-[#1C4D8F]">Payment method</h2>

        <div
          role="radiogroup"
          aria-label="Moyen de paiement"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {PAYMENT_OPTIONS.map((option) => {
            const isSelected = selectedMethod === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectMethod(option.id)}
                className={`text-left rounded-xl border p-4 transition-all focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/30 cursor-pointer ${
                  isSelected
                    ? "border-[#193E74] bg-[#EFF5FB] ring-2 ring-[#193E74]/20"
                    : "border-[#BDC4CE] bg-[#FDFEFF] hover:border-[#2483B7] hover:bg-[#F3F9FD]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isSelected
                        ? "bg-[#193E74] text-white"
                        : "bg-[#E8F2FA] text-[#1D4D8E]"
                    }`}
                  >
                    {option.icon === "card" ? (
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#142F55]">
                      {option.label}
                    </p>
                    <p className="text-xs text-[#8E9CB2] truncate">
                      {option.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {errors.paymentMethod ? (
          <p role="alert" className="text-xs font-medium text-[#760007]">
            {errors.paymentMethod.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={!isMethodSelected || isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#193E74] px-6 py-3.5 text-sm font-semibold text-[#F0F9FD] shadow-xs transition-colors hover:bg-[#1D4D8E] focus:outline-none focus:ring-2 focus:ring-[#1D4D8E]/40 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Chargement...</span>
          </>
        ) : (
          <>
            <span>Continuer</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
