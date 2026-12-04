import type { Metadata } from "next";
import PaymentProcessing from "@/src/components/features/payment/PaymentProcessing";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Paiement — Traitement en cours | Tunaxa",
  description:
    "Traitement sécurisé de votre commande Tunaxa. Veuillez patienter quelques instants.",
};

interface PaymentProcessingPageProps {
  searchParams: Promise<{ plan?: string; billing?: string; method?: string }>;
}

export default async function PaymentProcessingPage({
  searchParams,
}: PaymentProcessingPageProps) {
  const { plan, billing, method } = await searchParams;

  return (
    <div className="min-h-screen bg-[#F8FCFF] text-[#2D2F4B] overflow-x-hidden">
      <section
        className="relative pt-40 sm:pt-44 pb-24"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(36, 131, 183, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(36, 131, 183, 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <PaymentProcessing
            initialPlanId={plan}
            initialBilling={billing}
            initialMethod={method}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
