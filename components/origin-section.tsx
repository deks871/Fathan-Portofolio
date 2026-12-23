import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ORIGIN_PROJECT } from "@/lib/portfolio-data";

export function OriginSection() {
  return (
    <section id="origin" className="scroll-mt-16 border-t border-[#ffffff14]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06b6d4]">Origin</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#f8fafc] sm:text-4xl">
            {ORIGIN_PROJECT.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8b93a1]">{ORIGIN_PROJECT.description}</p>
          <a
            href={ORIGIN_PROJECT.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-1.5 border-b border-[#ffffff33] pb-1 text-sm font-medium text-[#f8fafc] transition-colors duration-200 hover:border-[#06b6d4] hover:text-[#06b6d4]"
          >
            Kunjungi situs
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <a
          href={ORIGIN_PROJECT.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka ${ORIGIN_PROJECT.title}`}
          className="group relative block aspect-[2/1] overflow-hidden rounded-2xl border border-[#ffffff10] bg-[#111318] p-2 sm:p-3 lg:col-span-8"
        >
          <div className="relative h-full w-full">
            <Image
              src={ORIGIN_PROJECT.image}
              alt={ORIGIN_PROJECT.imageAlt}
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
