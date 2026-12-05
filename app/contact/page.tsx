import type { Metadata } from "next";
import ContactForm from "@/src/components/features/contact/ContactForm";
import WorldMapIllustration from "@/src/components/features/contact/WorldMapIllustration";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Let's Connect | Tunaxa",
  description:
    "Directly connect with Tunaxa core engineering and product leadership. Guaranteed response within 24 hours.",
};

export default function ContactPage() {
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
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-[#0D2749] to-[#1F5DAF] bg-clip-text text-transparent">
                  Get in Touch
                </h1>
                <p className="text-sm sm:text-base text-[#2D2F4B]/80 leading-relaxed max-w-xl">
                  Directly connect with our core engineering and product leadership.
                  Every inquiry is reviewed by technical architects with a guaranteed
                  response within 24 hours.
                </p>
              </div>

              <ContactForm />
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-2xl">
                <WorldMapIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
