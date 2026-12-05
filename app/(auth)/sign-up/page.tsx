import type { Metadata } from "next";
import SignUpForm from "@/src/components/features/auth/SignUpForm";
import AuthSecurityIllustration from "@/src/components/features/auth/AuthSecurityIllustration";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Sign Up | Tunaxa",
  description:
    "Créez votre compte Tunaxa en moins d'une minute pour accéder à l'écosystème.",
};

export default function SignUpPage() {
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
            {/* Left column: Security illustration (Figma Make an account) */}
            <div className="order-2 lg:order-1 lg:col-span-6 flex items-center justify-center">
              <AuthSecurityIllustration />
            </div>

            {/* Right column: Sign Up form */}
            <div className="order-1 lg:order-2 lg:col-span-6 max-w-lg w-full mx-auto">
              <SignUpForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
