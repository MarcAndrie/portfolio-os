import { Download, ExternalLink, FileText } from "lucide-react";
import { resume } from "@/data/resume";

export default function ResumeCard() {
  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-6 md:gap-10">
      <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="min-w-0">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#40513B]/15 text-[#40513B]">
            <FileText size={30} strokeWidth={1.35} />
          </div>

          <div className="font-mono text-xs tracking-[0.3em] text-[#40513B]">
            DOCUMENT
          </div>
          <h2 className="mt-4 max-w-full break-words text-3xl font-extralight leading-tight text-white">
            {resume.fileName}
          </h2>
          <p className="mt-4 max-w-[340px] text-sm leading-6 text-zinc-400">
            {resume.summary}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <a
            href={resume.href}
            download
            className="flex h-11 items-center justify-center gap-2 rounded-full border border-[#40513B]/50 bg-[#40513B]/15 font-mono text-xs text-white transition hover:border-[#40513B] hover:bg-[#40513B]/25"
          >
            <Download size={14} strokeWidth={1.75} />
            Download
          </a>
          <a
            href={resume.href}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 font-mono text-xs text-zinc-300 transition hover:border-[#40513B] hover:bg-white/10 hover:text-white"
          >
            <ExternalLink size={14} strokeWidth={1.75} />
            View
          </a>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-6 md:gap-0 overflow-hidden border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <div className="border-b border-white/10 pb-5">
          <div className="mb-3 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            CV SNAPSHOT
          </div>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-sm text-zinc-500">Updated</p>
              <p className="mt-1 text-2xl font-extralight text-white">
                {resume.updated}
              </p>
            </div>
            <div className="max-w-[180px] rounded-full bg-white/10 px-3 py-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#40513B]">
              {resume.role}
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 pt-6">
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            HIGHLIGHTS
          </div>
          <div className="space-y-4">
            {resume.highlights.map((highlight, idx) => (
              <div
                key={highlight}
                className="flex gap-3 border-b border-white/10 pb-4 text-sm leading-6 text-zinc-300 last:border-b-0"
              >
                <span className="shrink-0 font-mono text-[#40513B]">
                  {idx === resume.highlights.length - 1 ? "\\--" : "|--"}
                </span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
