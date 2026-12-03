import type { Metadata } from "next";
import ForgotPasswordForm from "@/src/components/features/auth/ForgotPasswordForm";
import AuthForgotPasswordIllustration from "@/src/components/features/auth/AuthForgotPasswordIllustration";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Forgot Password | Tunaxa",
  description:
    "Réinitialisez votre mot de passe Tunaxa en saisissant votre adresse e-mail.",
};

export default function ForgotPasswordPage() {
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
            <div className="order-2 lg:order-1 lg:col-span-6 flex items-center justify-center">
              <AuthForgotPasswordIllustration />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 max-w-lg w-full mx-auto">
              <ForgotPasswordForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
