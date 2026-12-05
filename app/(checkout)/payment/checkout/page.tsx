import type { Metadata } from "next";
import PaymentStep2 from "@/src/components/features/payment/PaymentStep2";
import PaymentCheckoutIllustration from "@/src/components/features/payment/PaymentCheckoutIllustration";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Paiement — Étape 2 | Tunaxa",
  description:
    "Saisissez vos coordonnées de paiement sécurisées et votre adresse de facturation.",
};

interface PaymentCheckoutPageProps {
  searchParams: Promise<{ plan?: string; billing?: string; method?: string }>;
}

export default async function PaymentCheckoutPage({
  searchParams,
}: PaymentCheckoutPageProps) {
  const { plan, billing, method } = await searchParams;

  return (
    <div className="min-h-screen bg-[#F8FCFF] text-[#2D2F4B] overflow-x-hidden">
      <section
        className="relative pt-40 sm:pt-44 pb-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(36, 131, 183, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(36, 131, 183, 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 lg:col-span-5 flex items-center justify-center">
              <PaymentCheckoutIllustration />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 max-w-xl w-full mx-auto">
              <PaymentStep2
                initialPlanId={plan}
                initialBilling={billing}
                initialMethod={method}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
