import Image from "next/image";
import Link from "next/link";

const values = [
  {
    title: "One Connected Ecosystem",
    description:
      "Keep customer relationships, documents and team workflows connected as your business grows.",
    image: "connected-onboarding",
    href: "/our-products",
    label: "Explore our products",
    icon: "M9 7H7a5 5 0 0 0 0 10h2m6-10h2a5 5 0 0 1 0 10h-2m-7-5h8",
  },
  {
    title: "Focus on What Matters",
    description:
      "Reduce repetitive work by connecting the tools your team uses and giving routine processes a clear path.",
    image: "document-automation",
    href: "/services",
    label: "Explore our services",
    icon: "M12 3v4m0 10v4M3 12h4m10 0h4m-9-5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  },
  {
    title: "Simplify Everyday Work",
    description:
      "Make it easier to find information, hand work over and see what needs attention.",
    image: "saas-analytics-workflow",
    href: "/contact",
    label: "Talk to Tunaxa",
    icon: "M5 4h14v16H5zm3 5 2 2 4-4m-6 8h8",
  },
];

const primaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-[#1d4d8e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173a65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4d8e]";
const sectionHeading = "text-3xl font-bold tracking-tight text-[#183b66] sm:text-4xl";
const bodyCopy = "text-base leading-relaxed text-[#2d2f4b] sm:text-lg";

export default function AboutSection() {
  return (
    <div className="space-y-16 sm:space-y-24">
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-28 text-center">
        <h1
          id="about-heading"
          className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-[#183b66] sm:text-5xl"
        >
          We don’t add complexity. We make business work better.
        </h1>
        <p className={`mx-auto mt-5 max-w-2xl ${bodyCopy}`}>
          Tunaxa builds connected software and custom solutions that make business
          technology simpler, smarter and more accessible.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/our-products" className={primaryLink}>
            Explore our products
          </Link>
          <Link
            href="#vision"
            className="inline-flex min-h-11 items-center rounded-md border border-[#1d4d8e] bg-white px-5 py-2.5 text-sm font-semibold text-[#183b66] hover:bg-[#e8f2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4d8e]"
          >
            Our vision
          </Link>
        </div>
        <Image
          src="/assets/illustrations/mobile-settings.webp"
          width={512}
          height={513}
          sizes="(max-width: 640px) 256px, 384px"
          alt=""
          preload
          className="mx-auto mt-8 h-auto w-64 max-w-full sm:w-96"
        />
      </section>

      <section
        aria-labelledby="story-heading"
        className="grid items-center gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-10"
      >
        <Image
          src="/assets/images/tunaxa-logotype-blue.svg"
          width={301}
          height={207}
          alt="Tunaxa"
          className="mx-auto h-auto w-36 max-w-full sm:w-52"
        />
        <div>
          <h2 id="story-heading" className={sectionHeading}>
            Why we built Tunaxa
          </h2>
          <p className={`mt-4 ${bodyCopy}`}>
            We started with a practical problem: growing teams often rely on
            separate tools to get a single job done. We built Tunaxa to bring
            that work together and make business software easier to adopt and use.
          </p>
        </div>
      </section>

      <section aria-labelledby="ecosystem-heading" className="grid items-center gap-7 sm:grid-cols-2 sm:gap-10">
        <div>
          <h2 id="ecosystem-heading" className={sectionHeading}>
            One Ecosystem. Five Solutions.
          </h2>
          <p className={`mb-6 mt-4 ${bodyCopy}`}>
            Tunaxa brings together CRM for sales, Workspace for collaboration,
            Sign for digital signatures, Book for scheduling, and Pass for
            credential management.
          </p>
          <Link href="/our-products" className={primaryLink}>
            Explore the ecosystem
          </Link>
        </div>
        <Image
          src="/assets/illustrations/global-collaboration.webp"
          width={547}
          height={542}
          sizes="(max-width: 640px) 288px, 384px"
          alt=""
          className="mx-auto h-auto w-72 max-w-full sm:w-96"
        />
      </section>

      <section id="vision" aria-labelledby="vision-heading" className="scroll-mt-28">
        <h2 id="vision-heading" className={`mb-8 text-center ${sectionHeading}`}>
          A Vision for Smarter Business
        </h2>
        <ul className="space-y-5">
          {values.map(({ title, description, image, label, href, icon }) => (
            <li
              key={title}
              className="grid items-center gap-5 rounded-2xl border border-[#d6e4ef] bg-white p-4 sm:grid-cols-2 sm:gap-8 sm:p-6"
            >
              <div>
                <div className="flex items-start gap-3 text-[#183b66]">
                  <svg
                    aria-hidden="true"
                    className="mt-0.5 size-6 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={icon} />
                  </svg>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
                </div>
                <p className={`mb-5 mt-3 ${bodyCopy}`}>{description}</p>
                <Link href={href} className={primaryLink}>
                  {label}
                </Link>
              </div>
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#e8f2fa]">
                <Image
                  src={`/assets/illustrations/${image}.webp`}
                  fill
                  sizes="(max-width: 639px) 90vw, (max-width: 1279px) 44vw, 512px"
                  alt=""
                  className="object-contain"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
