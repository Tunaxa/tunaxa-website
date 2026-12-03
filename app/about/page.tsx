import type { Metadata } from "next";
import AboutSection from "../components/about/about";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About Tunaxa",
  description: "Why we built Tunaxa and our vision for simpler business software.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#eff5fb] via-white to-[#eff5fb]">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-32 sm:px-8">
        <AboutSection />
        <Footer />
      </div>
    </div>
  );
}
