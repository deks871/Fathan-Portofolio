import { ArrowUpRight } from "lucide-react";
import { CONTACT_LINKS, PROFILE } from "@/lib/portfolio-data";

export function ContactFooter() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-[#ffffff14]">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06b6d4]">Contact</p>
        <h2 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-[#f8fafc] sm:text-6xl">
          Punya ide, feedback, atau proyek untuk dibahas?
        </h2>

        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-10 inline-block break-all text-xl font-medium text-[#f8fafc] underline decoration-[#ffffff33] underline-offset-8 transition-colors duration-200 hover:text-[#06b6d4] hover:decoration-[#06b6d4] sm:text-3xl"
        >
          {PROFILE.email}
        </a>

        <ul className="mt-16">
          {CONTACT_LINKS.filter((l) => l.label !== "Email").map((link) => (
            <li key={link.label} className="border-b border-[#ffffff14] first:border-t">
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group flex min-h-[64px] items-center justify-between gap-4 text-[#8b93a1] transition-colors duration-200 hover:text-[#f8fafc]"
              >
                <span className="text-lg font-medium text-[#f8fafc] sm:text-2xl">{link.label}</span>
                <span className="inline-flex items-center gap-2 font-mono text-sm">
                  {link.handle}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#06b6d4]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-16 font-mono text-xs text-[#6b7280]">
          © 2026 {PROFILE.fullName} · Kota Madiun, Indonesia
        </p>
      </div>
    </footer>
  );
}
