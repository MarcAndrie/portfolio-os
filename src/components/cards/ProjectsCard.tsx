"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";

interface ProjectsCardProps {
  onProjectClick: (project: Project) => void;
}

export default function ProjectsCard({ onProjectClick }: ProjectsCardProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const projectsPerPage = 2;
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const startIdx = currentPage * projectsPerPage;
  const displayedProjects = projects.slice(
    startIdx,
    startIdx + projectsPerPage
  );

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <div className="h-auto md:h-full min-h-0">
      <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[64px_1fr] gap-4 md:gap-6">
        <aside className="flex min-h-0 flex-row md:flex-col items-center justify-between border-b pb-4 md:pb-0 md:border-b-0 md:border-r border-white/10 pr-0 md:pr-4 gap-4 md:gap-0">
          <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-500 md:[writing-mode:vertical-rl]">
            PAGE {currentPage + 1}/{totalPages}
          </div>

          <div className="flex flex-row md:flex-col items-center gap-3">
            {Array.from({ length: totalPages }).map((_, pageIndex) => (
              <button
                key={pageIndex}
                onClick={() => setCurrentPage(pageIndex)}
                aria-label={`Go to project page ${pageIndex + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  currentPage === pageIndex
                    ? "bg-[#40513B]"
                    : "bg-white/15 hover:bg-white/35"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-row md:flex-col gap-2">
            <button
              onClick={prevPage}
              aria-label="Previous project page"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-500 transition hover:border-[#40513B] hover:text-white"
            >
              <ChevronLeft size={15} strokeWidth={1.75} />
            </button>

            <button
              onClick={nextPage}
              aria-label="Next project page"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-500 transition hover:border-[#40513B] hover:text-white"
            >
              <ChevronRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </aside>

        <div className="grid h-auto md:h-full min-h-0 grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {displayedProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => onProjectClick(project)}
              className="flex h-full min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition-all hover:border-[#40513B] hover:bg-white/10"
            >
              <div>
                <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
                  {project.title.toUpperCase()}
                </div>

                <p className="text-sm font-semibold leading-6 text-white">
                  {project.tech}
                </p>
              </div>

              <div className="my-5 min-h-0 flex-1 space-y-2 overflow-hidden text-sm leading-6 text-zinc-400">
                {project.features.slice(0, 4).map((feature, idx) => (
                  <div key={idx} className="line-clamp-1">
                    {idx === 3 ? "\\--" : "|--"} {feature}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
                <span>Status</span>
                <span className="capitalize text-[#40513B]">
                  {project.status}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
