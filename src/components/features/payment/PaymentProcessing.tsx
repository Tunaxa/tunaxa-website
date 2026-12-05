"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Lock, ShieldCheck } from "lucide-react";
import {
  calculateCosts,
  formatUsd,
  resolveBillingCycle,
  resolvePlan,
} from "./paymentPlans";

interface PaymentProcessingProps {
  initialPlanId?: string;
  initialBilling?: string;
  initialMethod?: string;
}

const PROCESSING_STEPS: ReadonlyArray<string> = [
  "Vérification sécurisée de vos informations",
  "Chiffrement SSL et autorisation en cours",
  "Activation de votre abonnement Tunaxa",
];

function generateTransactionReference(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `TNX-${randomDigits}`;
}

export default function PaymentProcessing({
  initialPlanId,
  initialBilling,
  initialMethod,
}: PaymentProcessingProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState<number>(0);

  const { plan } = resolvePlan(initialPlanId);
  const billingCycle = resolveBillingCycle(initialBilling);
  const method =
    initialMethod === "bank_transfer" ? "bank_transfer" : "card";
  const costs = calculateCosts(plan, billingCycle);

  useEffect(() => {
    const stepOneTimer = window.setTimeout(() => {
      setStepIndex(1);
    }, 850);

    const stepTwoTimer = window.setTimeout(() => {
      setStepIndex(2);
    }, 1700);

    const redirectTimer = window.setTimeout(() => {
      const params = new URLSearchParams({
        plan: plan.id,
        billing: billingCycle,
        method,
        tx: generateTransactionReference(),
      });
      router.replace(`/payment/thank-you?${params.toString()}`);
    }, 2600);

    return () => {
      window.clearTimeout(stepOneTimer);
      window.clearTimeout(stepTwoTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [billingCycle, method, plan.id, router]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-lg rounded-2xl border border-[#86B5CB] bg-[#FDFEFF] p-6 sm:p-10 shadow-sm text-center space-y-6"
    >
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border-4 border-[#E8F2FA] border-t-[#193E74] border-r-[#2483B7] animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF5FB] text-[#193E74]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FA] px-3 py-1 text-xs font-semibold text-[#1D4D8E]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Étape 3 / 3 · Traitement sécurisé</span>
        </span>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C4D8F]">
          Traitement de votre paiement...
        </h1>
        <p className="text-sm text-[#2D2F4B]/80">
          Offre <span className="font-semibold text-[#142F55]">Tunaxa {plan.name}</span>{" "}
          · {formatUsd(costs.total)}
        </p>
      </div>

      <ul className="space-y-2.5 text-left rounded-xl bg-[#F3F9FD] p-4">
        {PROCESSING_STEPS.map((label, index) => {
          const isCompleted = index < stepIndex;
          const isCurrent = index === stepIndex;
          return (
            <li
              key={label}
              className="flex items-center gap-3 text-xs sm:text-sm"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                  isCompleted
                    ? "bg-[#193E74] text-white"
                    : isCurrent
                      ? "border-2 border-[#1D4D8E] bg-[#FDFEFF] text-[#1D4D8E]"
                      : "border border-[#BDC4CE] bg-[#FDFEFF] text-[#8E9CB2]"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3 w-3" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={
                  isCompleted || isCurrent
                    ? "font-semibold text-[#142F55]"
                    : "text-[#8E9CB2]"
                }
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="rounded-lg border border-[#EBD6AB] bg-[#EBD6AB]/25 px-4 py-3 text-xs font-semibold text-[#142F55]">
        Merci de ne pas quitter ni rafraîchir cette page pendant la validation.
      </div>
    </div>
  );
}
