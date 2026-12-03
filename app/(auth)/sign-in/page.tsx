import type { Metadata } from "next";
import Link from "next/link";
import SignInForm from "@/src/components/features/auth/SignInForm";
import AuthOfficeIllustration from "@/src/components/features/auth/AuthOfficeIllustration";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Sign In | Tunaxa",
  description:
    "Connectez-vous à votre espace Tunaxa pour accéder à vos outils et services.",
};

export default function SignInPage() {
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
            {/* Left column: Tunaxa welcome + Sign In form */}
            <div className="lg:col-span-6 max-w-lg w-full mx-auto lg:mx-0 space-y-6">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BDC4CE]/70 bg-[#FDFEFF] px-3 py-1 text-xs font-semibold text-[#193E74]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#2483B7]" />
                  <span>Tunaxa Ecosystem</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#100F14]">
                  Welcome To Tunaxa 👋
                </h1>
                <p className="text-sm text-[#2D2F4B]/80 leading-relaxed">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/sign-up"
                    className="font-semibold text-[#1D4D8E] hover:underline focus:outline-none focus:underline"
                  >
                    Create a new account now. It&apos;s FREE! It takes less than
                    a minute.
                  </Link>
                </p>
              </div>

              <SignInForm />
            </div>

            {/* Right column: Tunaxa office illustration */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <AuthOfficeIllustration />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
