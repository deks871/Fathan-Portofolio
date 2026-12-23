"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/lib/portfolio-data";

function ProjectCard({
  project,
  wide,
  horizontal,
}: {
  project: ProjectItem;
  wide: boolean;
  horizontal?: boolean;
}) {
  if (horizontal) {
    return (
      <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka live demo ${project.title}`}
          className="group relative block aspect-[2/1] overflow-hidden rounded-2xl border border-[#ffffff10] bg-[#111318] p-2 sm:p-3 lg:col-span-7"
        >
          <div className="relative h-full w-full">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw"
              className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </a>

        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-mono text-xs text-[#6b7280]">{project.index}</span>
            <h3 className="text-2xl font-bold tracking-tight text-[#f8fafc] sm:text-3xl">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[#6b7280]">{project.categoryLabel}</span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-[#8b93a1]">{project.description}</p>
          <p className="mt-3 font-mono text-xs leading-relaxed text-[#6b7280]">{project.stack.join(" · ")}</p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-[#f8fafc] transition-colors duration-200 hover:text-[#06b6d4]"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[#8b93a1] transition-colors duration-200 hover:text-[#f8fafc]"
            >
              {project.repoName}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={wide ? "md:col-span-2" : ""}>
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buka live demo ${project.title}`}
        className="group relative block aspect-[2/1] overflow-hidden rounded-2xl border border-[#ffffff10] bg-[#111318] p-2 sm:p-3"
      >
        <div className="relative h-full w-full">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={wide ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 1152px) 528px, (min-width: 768px) 50vw, 100vw"}
            className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </a>

      <div className={`mt-5 flex flex-col gap-4 ${wide ? "md:flex-row md:items-start md:justify-between md:gap-16" : ""}`}>
        <div className={wide ? "md:max-w-xl" : ""}>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#6b7280]">{project.index}</span>
            <h3 className={`font-bold tracking-tight text-[#f8fafc] ${wide ? "text-3xl sm:text-4xl" : "text-xl"}`}>
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[#6b7280]">{project.categoryLabel}</span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-[#8b93a1]">{project.description}</p>
          <p className="mt-3 font-mono text-xs leading-relaxed text-[#6b7280]">{project.stack.join(" · ")}</p>
        </div>

        <div className="flex shrink-0 items-center gap-6 text-sm">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-medium text-[#f8fafc] transition-colors duration-200 hover:text-[#06b6d4]"
          >
            Live Demo
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[#8b93a1] transition-colors duration-200 hover:text-[#f8fafc]"
          >
            {project.repoName}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilterCategory>("All");

  const visible =
    filter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.filterCategories.includes(filter));

  return (
    <section id="projects" className="scroll-mt-16 border-t border-[#ffffff14]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06b6d4]">Projects</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#f8fafc] sm:text-4xl">
              Karya terpilih
            </h2>
          </div>

          <div role="group" aria-label="Filter kategori proyek" className="flex flex-wrap gap-x-6 gap-y-2">
            {PROJECT_FILTERS.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`cursor-pointer border-b py-1.5 text-sm transition-colors duration-200 ${
                    active
                      ? "border-[#06b6d4] text-[#f8fafc]"
                      : "border-transparent text-[#8b93a1] hover:text-[#f8fafc]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2">
          {visible.map((project, i) => {
            const isHorizontal = project.id === "void-survivor";
            const isFullSpan = Boolean(project.flagship) || isHorizontal || visible.length === 1;

            return (
              <div
                key={project.id}
                className={
                  isFullSpan
                    ? "md:col-span-2"
                    : i % 2 === 0
                      ? ""
                      : "md:mt-24"
                }
              >
                <ProjectCard
                  project={project}
                  wide={isFullSpan && !isHorizontal}
                  horizontal={isHorizontal}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
