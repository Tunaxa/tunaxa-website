import Link from "next/link";
import styles from "./HomeFaq.module.css";

const questions = [
  {
    question: "What is TUNAXA?",
    answer:
      "Tunaxa brings together business software and custom engineering services. Its products cover everyday work such as managing customer relationships, sharing documents and booking meetings.",
  },
  {
    question: "Who are TUNAXA’s solutions designed for?",
    answer:
      "Tunaxa is designed for growing businesses and teams that need tools for sales, collaboration, scheduling or document workflows.",
  },
  {
    question: "What products are included in the TUNAXA ecosystem?",
    answer:
      "The product suite includes CRM for sales, Workspace for collaboration, Sign for digital signatures, Book for scheduling, and Pass for credential management.",
    link: { href: "/our-products", label: "Explore our products" },
  },
  {
    question: "How can I get started with TUNAXA?",
    answer:
      "Start by exploring the product that fits your needs. If you’d like help choosing a product or planning a project, contact the Tunaxa team.",
    link: { href: "/contact", label: "Contact Tunaxa" },
  },
  {
    question: "How does TUNAXA protect business data?",
    answer:
      "Data protection features depend on the product. Tell us which product you’re evaluating and what requirements you have, and we can walk through the relevant controls with you.",
  },
  {
    question: "Does TUNAXA offer custom development services?",
    answer:
      "Yes. The team offers custom web and mobile development, API development, and integrations for existing systems.",
    link: { href: "/services", label: "Explore our services" },
  },
  {
    question: "Where can I find pricing and billing details?",
    answer:
      "The pricing page lists plans by product and lets you compare monthly and annual billing. Contact us if you need details about a plan or subscription before choosing it.",
    link: { href: "/pricing", label: "View pricing" },
  },
];

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="scroll-mt-28 bg-linear-to-br from-white to-[#eff5fb] px-5 py-12 sm:px-10 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center sm:mb-14">
          <h2
            id="home-faq-heading"
            lang="fr"
            className="text-3xl font-bold tracking-tight text-[#183b66] sm:text-4xl"
          >
            Foire aux questions (FAQ)
          </h2>
          <p lang="fr" className="mt-3 text-base text-[#2d2f4b] sm:text-lg">
            L’intelligence qui simplifie la gestion et fait grandir les entreprises
          </p>
        </header>

        <div className="grid gap-3 sm:gap-4">
          {questions.map(({ question, answer, link }) => (
            <details
              key={question}
              name="tunaxa-home-faq"
              className={`${styles.item} border-y border-[#9baebd] bg-white/50`}
            >
              <summary className={`${styles.summary} flex min-h-14 cursor-pointer items-center justify-between gap-4 px-3 py-4 text-left text-base font-semibold leading-snug text-[#183b66] transition-colors hover:bg-[#e8f2fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4d8e] sm:px-4 sm:text-lg`}>
                {question}
                <svg
                  className={`${styles.chevron} size-5 shrink-0`}
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="px-3 pb-5 text-sm leading-relaxed text-[#2d2f4b] sm:px-4 sm:text-base">
                <p>{answer}</p>
                {link && (
                  <Link
                    href={link.href}
                    className="mt-2 inline-block font-semibold text-[#1d4d8e] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
