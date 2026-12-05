import type { BillingCycle } from "@/src/types/payment";

export interface CheckoutPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
}

export const VAT_RATE = 0.2;

export const CHECKOUT_PLANS: ReadonlyArray<CheckoutPlan> = [
  { id: "starter", name: "Starter", monthlyPrice: 49, annualMonthlyPrice: 39.2 },
  { id: "pro", name: "Pro", monthlyPrice: 129, annualMonthlyPrice: 103.2 },
  { id: "enterprise", name: "Enterprise", monthlyPrice: 299, annualMonthlyPrice: 239.2 },
  { id: "tunaxa-one", name: "Tunaxa One", monthlyPrice: 399, annualMonthlyPrice: 319.2 },
];

export function resolvePlan(planId?: string): {
  plan: CheckoutPlan;
  isDemo: boolean;
} {
  if (planId) {
    const match = CHECKOUT_PLANS.find(
      (item) => item.id === planId.trim().toLowerCase()
    );
    if (match) {
      return { plan: match, isDemo: false };
    }
  }
  return { plan: CHECKOUT_PLANS[1], isDemo: true };
}

export function resolveBillingCycle(rawBilling?: string): BillingCycle {
  return rawBilling === "annual" ? "annual" : "monthly";
}

export function calculateCosts(plan: CheckoutPlan, billingCycle: BillingCycle) {
  const subtotal =
    billingCycle === "annual"
      ? Number((plan.annualMonthlyPrice * 12).toFixed(2))
      : Number(plan.monthlyPrice.toFixed(2));
  const vatAmount = Number((subtotal * VAT_RATE).toFixed(2));
  const total = Number((subtotal + vatAmount).toFixed(2));

  return { subtotal, vatAmount, total };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
