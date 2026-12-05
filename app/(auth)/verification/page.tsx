import type { Metadata } from "next";
import VerificationFlow from "@/src/components/features/auth/VerificationFlow";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Verification | Tunaxa",
  description:
    "Vérifiez votre compte Tunaxa à l'aide du code de sécurité à 6 chiffres.",
};

interface VerificationPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function VerificationPage({
  searchParams,
}: VerificationPageProps) {
  const { email } = await searchParams;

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
          <VerificationFlow initialEmail={email} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
