import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-36">
      <p className="text-sm text-[#8b93a1]">
        {PROFILE.fullName} <span className="mx-1.5 text-[#ffffff33]">/</span> {PROFILE.role}
      </p>

      <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-[#f8fafc] sm:text-6xl lg:text-7xl">
        Membangun produk web dan AI, dari nol sampai live.
      </h1>

      <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8b93a1] sm:text-lg">
        Next.js, Supabase, dan AI APIs untuk produk yang benar-benar dipakai.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f8fafc] px-6 text-sm font-semibold text-[#0a0a0c] transition-colors duration-200 hover:bg-[#06b6d4]"
        >
          Lihat Proyek
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#ffffff24] px-6 text-sm font-medium text-[#f8fafc] transition-colors duration-200 hover:border-[#ffffff66]"
        >
          GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-16 font-mono text-xs text-[#6b7280]">{PROFILE.summary}</p>
    </section>
  );
}
