import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Page not found | Tunaxa",
};

export default function NotFound() {
  return (
    <>
      <section
        aria-labelledby="not-found-heading"
        className="grid min-h-[70vh] place-items-center bg-[#f7fbff] px-5 pb-20 pt-32 sm:px-8"
        style={{
          backgroundImage:
            "linear-gradient(#dbe8f3 1px, transparent 1px), linear-gradient(90deg, #dbe8f3 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="flex w-full max-w-lg flex-col items-center text-center">
          {/* The illustration already contains the visible 404 heading. */}
          <h1 id="not-found-heading" className="sr-only">
            404 — Page not found
          </h1>
          <Image
            src="/assets/illustrations/error-404.webp"
            width={574}
            height={696}
            sizes="(max-width: 639px) 232px, 288px"
            alt=""
            loading="eager"
            className="h-auto w-[232px] max-w-full sm:w-72"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#2d2f4b] sm:text-base">
            This page may have moved or the address may be incorrect. You can
            head back to the homepage to find what you need.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#1d4d8e] px-6 py-2 text-sm font-semibold text-white hover:bg-[#163b6d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4d8e]"
          >
            Back to homepage
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
