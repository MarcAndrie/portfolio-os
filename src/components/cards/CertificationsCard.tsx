import { Award, Clock, LockKeyhole } from "lucide-react";
import { certifications } from "@/data/certifications";

const statusLabel = {
  "in-progress": "In Progress",
  planned: "Planned",
};

const statusIcon = {
  "in-progress": Clock,
  planned: LockKeyhole,
};

export default function CertificationsCard() {
  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[1fr_280px] gap-6 md:gap-8">
      <div 
        className="flex min-h-0 flex-col gap-4 md:overflow-y-auto pr-2"
        onWheel={(e) => e.stopPropagation()}
      >
        {certifications.map((certification, idx) => {
          const StatusIcon = statusIcon[certification.status];

          return (
            <div
              key={certification.provider}
              className="grid flex-1 grid-cols-[52px_1fr] overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-[#40513B] hover:bg-white/10"
            >
              <div className="flex flex-col items-center border-r border-white/10 py-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#40513B]/15 text-[#40513B]">
                  <Award size={17} strokeWidth={1.6} />
                </div>
                <div className="mt-4 flex-1 border-l border-white/10" />
                <div className="font-mono text-[10px] text-zinc-600">
                  0{idx + 1}
                </div>
              </div>

              <div className="flex min-h-0 flex-col justify-between p-5">
                <div>
                  <div className="mb-3 font-mono text-xs tracking-[0.3em] text-[#40513B]">
                    {certification.provider.toUpperCase()}
                  </div>
                  <p className="max-w-[520px] text-sm leading-6 text-zinc-300">
                    {certification.focus}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <StatusIcon size={14} strokeWidth={1.6} />
                    {statusLabel[certification.status]}
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#40513B]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <aside className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <div>
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            ROADMAP
          </div>
          <p className="text-sm leading-6 text-zinc-400">
            Certifications are intentionally tracked as a small roadmap for now.
            This keeps the card easy to expand once certificates and links are
            ready.
          </p>
        </div>

        <div className="space-y-3 font-mono text-xs text-zinc-500">
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span>Total</span>
            <span className="text-zinc-300">{certifications.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Active</span>
            <span className="text-[#40513B]">01</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
