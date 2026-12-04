import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import nadinePortrait from "../../public/assets/team/nadine-mlayah.webp";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Meet the team | Tunaxa",
  description: "Meet the people and departments behind Tunaxa.",
};

type Member = {
  name: string;
  portrait: string | StaticImageData;
  portraitClassName?: string;
  linkedin?: string;
  email?: string;
};

const founder: Member = { name: "Jasper Jamlaoui", portrait: "board-01" };
const companyLinkedIn = "https://www.linkedin.com/company/tunaxa/";
const companyEmail = "contact@tunaxa.com";

const departments: { name: string; role: string; members: Member[] }[] = [
  {
    name: "Board Admin",
    role: "Board member",
    members: [
      { name: "Khalil Shili", portrait: "board-02" },
      { name: "Mohamed Bechir", portrait: "board-03" },
      { name: "Moetaz Sellami", portrait: "board-04" },
      { name: "Sofien Chbichib", portrait: "board-05" },
      { name: "Mahdi Wesfene", portrait: "board-06" },
      { name: "Soumaya Ben Mrad", portrait: "board-07" },
      { name: "Ala Amara", portrait: "board-08" },
      { name: "Mariem Saibi", portrait: "board-09" },
    ],
  },
  {
    name: "Frontend",
    role: "Frontend development",
    members: [
      { name: "Nadine Mlayah", portrait: nadinePortrait, portraitClassName: "origin-[60%_10%] scale-115" },
      { name: "Nada Missaoui", portrait: "frontend-02" },
    ],
  },
  {
    name: "Backend",
    role: "Backend development",
    members: [
      { name: "Fida Brahmi", portrait: "backend-01" },
      { name: "Mohamed Ali Elheni", portrait: "backend-02" },
    ],
  },
  {
    name: "Media",
    role: "Media team",
    members: [{ name: "Mohamed Makki", portrait: "media-01" }],
  },
  {
    name: "DevOps",
    role: "DevOps team",
    members: [{ name: "Rochdi Fridhi", portrait: "devops-01" }],
  },
  {
    name: "Sales",
    role: "Sales team",
    members: [
      { name: "Syrine Alibi", portrait: "sales-01" },
      { name: "Ala Dhouibi", portrait: "sales-02" },
    ],
  },
];

function TeamPortrait({ portrait, sizes, className, imageClassName = "" }: { portrait: Member["portrait"]; sizes: string; className: string; imageClassName?: string }) {
  const src = typeof portrait === "string" ? `/assets/team/${portrait}.webp` : portrait;
  return (
    <div className={`relative isolate overflow-hidden bg-linear-to-br from-[#315571] to-[#102b45] ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/assets/icons/tunaxa-mark.webp')] bg-size-[115%_auto] bg-position-[center_top_15%] bg-no-repeat opacity-[0.08] brightness-0 invert" />
      <Image src={src} fill sizes={sizes} alt="" className={`object-cover object-top ${imageClassName}`} />
    </div>
  );
}

function TeamDivider({ id, title, main = false }: { id: string; title: string; main?: boolean }) {
  const Heading = main ? "h2" : "h3";

  return (
    <div className="mx-auto flex max-w-3xl items-center gap-4 sm:gap-7">
      <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-[#dce5f2] to-[#8398b5]" />
      <Heading id={id} className={main ? "text-2xl font-bold text-[#10233e] sm:text-3xl" : "text-lg font-semibold text-[#203b5d] sm:text-xl"}>
        {title}
      </Heading>
      <span aria-hidden="true" className="h-px flex-1 bg-linear-to-l from-[#dce5f2] to-[#8398b5]" />
    </div>
  );
}

function TeamContactLinks({ member, centered = false }: { member: Member; centered?: boolean }) {
  const { name, linkedin, email } = member;
  const linkClass = "grid size-10 place-items-center rounded-lg bg-[#e9eff8] text-[#183452] transition-colors hover:bg-[#dbe7fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3154a4]";
  const emailHref = email ? `mailto:${email}` : `mailto:${companyEmail}?subject=${encodeURIComponent(`For ${name}`)}`;

  return (
    <div className={`mt-3 flex gap-2 ${centered ? "justify-center" : ""}`}>
      <a
        href={linkedin ?? companyLinkedIn}
        aria-label={linkedin ? `${name} on LinkedIn` : "Tunaxa on LinkedIn"}
        className={linkClass}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.4 8.1a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.9 9.8h3v10.3h-3zM9.5 9.8h2.9v1.4a3.6 3.6 0 0 1 3.2-1.7c2.4 0 3.9 1.5 3.9 4.3v6.3h-3v-5.8c0-1.5-.6-2.2-1.8-2.2-1.3 0-2.2.9-2.2 2.3v5.7h-3z" />
        </svg>
      </a>
      <a href={emailHref} aria-label={email ? `Email ${name}` : `Email Tunaxa for ${name}`} className={linkClass}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      </a>
    </div>
  );
}

function TeamCard({ member, role }: { member: Member; role: string }) {
  const { name, portrait, portraitClassName } = member;

  return (
    <li className="w-full max-w-60 overflow-hidden rounded-2xl border border-[#dbe5f2] bg-white shadow-[0_8px_22px_#16334b12] min-[380px]:w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]">
      <TeamPortrait portrait={portrait} sizes="(max-width: 379px) 240px, (max-width: 639px) 46vw, 240px" className="aspect-square" imageClassName={portraitClassName} />
      <div className="px-3 py-4 text-center sm:px-4">
        <h4 className="font-bold leading-snug text-[#10233e]">{name}</h4>
        <p className="mt-1 text-sm text-[#435775]">{role}</p>
        <TeamContactLinks member={member} centered />
      </div>
    </li>
  );
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#f5f8fd] bg-[radial-gradient(ellipse_at_top_left,#e0eaf9,transparent_28%),radial-gradient(ellipse_at_top_right,#e0eaf9,transparent_29%)]">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-28 sm:px-8 sm:pt-32">
        <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-[#10233e] sm:text-5xl">
            Meet the <span className="text-[#3154a4]">Tunaxa</span> Team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#2d2f4b] sm:text-lg">
            Meet the people building Tunaxa, from product development and infrastructure to media and sales.
          </p>
        </header>

        <section aria-labelledby="team-founder" className="mx-auto mb-12 grid max-w-sm overflow-hidden rounded-3xl border border-[#cedcf0] bg-linear-to-br from-white to-[#eaf1fc] shadow-[0_12px_32px_#16334b18] sm:max-w-2xl sm:grid-cols-[2fr_3fr]">
          <TeamPortrait portrait={founder.portrait} sizes="(max-width: 639px) 380px, 270px" className="aspect-[5/4] sm:aspect-auto sm:min-h-56" />
          <div className="self-center p-6 sm:p-8">
            <p className="mb-2 inline-block rounded-full bg-[#dbe7fc] px-3 py-1 text-xs font-semibold text-[#254273]">CEO &amp; Founder</p>
            <h2 id="team-founder" className="text-2xl font-bold tracking-tight text-[#10233e] sm:text-3xl">{founder.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#435775] sm:text-base">Leads Tunaxa&apos;s vision, strategy, and growth.</p>
            <TeamContactLinks member={founder} />
          </div>
        </section>

        <section id="team-roster" aria-labelledby="team-heading" className="space-y-9 scroll-mt-28 sm:space-y-12">
          <TeamDivider id="team-heading" title="The Team" main />
          {departments.map(({ name, role, members }) => {
            const headingId = `team-${name.toLowerCase().replaceAll(" ", "-")}`;
            return (
              <section key={name} aria-labelledby={headingId}>
                <TeamDivider id={headingId} title={name} />
                <ul className="mt-5 flex flex-wrap justify-center gap-4 sm:mt-6 sm:gap-6">
                  {members.map((member) => <TeamCard key={member.name} member={member} role={role} />)}
                </ul>
              </section>
            );
          })}
        </section>
        <Footer />
      </div>
    </div>
  );
}
