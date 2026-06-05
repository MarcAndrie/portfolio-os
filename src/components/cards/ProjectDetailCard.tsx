"use client";

import { ArrowLeft, ImageIcon } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectDetailCardProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetailCard({
  project,
  onBack,
}: ProjectDetailCardProps) {
  return (
    <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-10">
      <div className="flex min-h-0 flex-col gap-4">
        <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#40513B]/20 to-white/5">
          <div className="text-center">
            <ImageIcon
              className="mx-auto mb-3 text-white/20"
              size={38}
              strokeWidth={1.25}
            />
            <div className="text-xs text-zinc-500">Project Image</div>
            <div className="mt-1 text-[10px] text-zinc-600">
              Placeholder
            </div>
          </div>
        </div>

        <button
          onClick={onBack}
          className="group flex h-11 items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 font-mono text-xs text-zinc-300 transition hover:border-[#40513B] hover:bg-white/10 hover:text-white"
        >
          <span>Back to projects</span>
          <ArrowLeft
            className="transition group-hover:-translate-x-0.5"
            size={15}
            strokeWidth={1.75}
          />
        </button>
      </div>

      <div className="flex h-full min-h-0 flex-col overflow-hidden border-l border-white/10 pl-8">
        <div className="border-b border-white/10 pb-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div className="font-mono text-xs tracking-[0.3em] text-[#40513B]">
              SELECTED PROJECT
            </div>
            <div className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#40513B]">
              {project.status}
            </div>
          </div>

          <h2 className="max-w-[430px] text-3xl font-extralight leading-tight text-white">
            {project.title}
          </h2>
        </div>

        {/* STYLISH SCROLLBAR MODIFICATIONS ADDED HERE:
          - [&::-webkit-scrollbar]:w-1.5 -> Makes it thin (6px)
          - [&::-webkit-scrollbar-track]:bg-transparent -> Hides the track background
          - [&::-webkit-scrollbar-thumb]:bg-zinc-800 -> Gives it a slick, near-black dark tone
          - [&::-webkit-scrollbar-thumb]:rounded-full -> Makes the edges perfectly round
        */}
        <div className="min-h-0 flex-1 overflow-y-auto pr-3 pt-5 
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-800
          [&::-webkit-scrollbar-thumb]:rounded-full
          hover:[&::-webkit-scrollbar-thumb]:bg-zinc-700
          transition-colors"
        >
          <div className="grid grid-cols-[120px_1fr] gap-x-6 gap-y-5 text-xs">
            <div className="font-mono tracking-[0.25em] text-[#40513B]">
              TECH
            </div>
            <p className="leading-5 text-zinc-300">{project.tech}</p>

            <div className="font-mono tracking-[0.25em] text-[#40513B]">
              ABOUT
            </div>
            <p className="leading-5 text-zinc-300">{project.description}</p>

            <div className="font-mono tracking-[0.25em] text-[#40513B]">
              FEATURES
            </div>
            <div className="space-y-2">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex gap-3 leading-5 text-zinc-300">
                  <span className="shrink-0 font-mono text-[#40513B]">
                    {idx === project.features.length - 1 ? "\\--" : "|--"}
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}