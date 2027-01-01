import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { LinkButton } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  CONTACT_WHATSAPP,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";

const COLUMNS: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
  {
    title: "Discover",
    links: [
      { href: "/explore", label: "Explore teachers" },
      { href: "/map", label: "District map" },
      { href: "/classes", label: "Classes" },
      { href: "/channels", label: "Channels" },
      { href: "/reels", label: "Reels" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/lms", label: "Learning hubs" },
      { href: "/lens", label: "Lens AI · Coming Soon" },
      { href: "/pricing", label: "Plans" },
      { href: "/register/teacher", label: "Join as a teacher" },
      { href: "/about", label: "About GuruLens" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: "/guidelines", label: "Community guidelines" },
      { href: "/about#verification", label: "Verified badge rules" },
      { href: "/support", label: "Support" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-10 overflow-hidden bg-[linear-gradient(180deg,#eef4ff,#ffffff_42%)] pt-8 text-ink-800">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0b6fe0,#0a3f8f_58%,#08245f)] px-6 py-10 text-white shadow-[0_24px_60px_rgba(10,63,143,0.28)] sm:px-10">
          <p className="text-sm font-semibold text-white/70">GuruLens</p>
          <h2 className="display-title mt-2 max-w-xl text-3xl text-white sm:text-5xl">
            Find the teacher who fits your learning.
          </h2>
          <p lang="si" className="font-si mt-3 max-w-lg text-[15px] leading-[1.85] font-semibold text-white/75">
            ඔබට ගැළපෙන ගුරුවරයා සොයාගන්න — විෂය, ශ්‍රේණිය සහ දිස්ත්‍රික්කය අනුව.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/explore" variant="secondary" className="bg-white text-brand-700">
              Explore teachers
            </LinkButton>
            <LinkButton href="/map" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10">
              Open district map
            </LinkButton>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Sri Lanka&apos;s education-first teacher discovery platform. Compare public teacher
              profiles, read reviews from enrolled students, and follow lessons in Sinhala, Tamil
              and English.
            </p>
            <div className="mt-4 flex flex-col gap-1 text-[13px] font-semibold text-ink-600">
              <a href={CONTACT_MAILTO} className="hover:text-brand-700">
                {CONTACT_EMAIL}
              </a>
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-brand-700">
                {CONTACT_PHONE}
              </a>
              <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700">
                WhatsApp {CONTACT_WHATSAPP}
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-bold tracking-widest text-ink-400 uppercase">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-sm text-ink-600 transition-colors hover:text-brand-700">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="ghost-wordmark -mb-6 overflow-hidden whitespace-nowrap" aria-hidden="true">
          GuruLens
        </p>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-ink-100 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} GuruLens · IneshDev (Pvt) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">
              Designed &amp; developed by
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ineshdev-dark.png" alt="IneshDev (Pvt) Ltd" className="h-7 w-auto opacity-80" width={140} height={36} />
          </div>
        </div>
      </div>
    </footer>
  );
}
