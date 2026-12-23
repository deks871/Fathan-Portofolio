import { STACK_ROWS } from "@/lib/portfolio-data";

export function StackSection() {
  return (
    <section id="stack" className="scroll-mt-16 border-t border-[#ffffff14]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06b6d4]">Stack</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#f8fafc] sm:text-4xl">
          Alat yang saya pakai
        </h2>

        <dl className="mt-12">
          {STACK_ROWS.map((row) => (
            <div
              key={row.category}
              className="grid gap-3 border-b border-[#ffffff14] py-6 first:border-t md:grid-cols-12 md:gap-8"
            >
              <dt className="text-sm font-medium text-[#f8fafc] md:col-span-4">{row.category}</dt>
              <dd className="font-mono text-sm leading-relaxed text-[#8b93a1] md:col-span-8">
                {row.items.join("  ·  ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
