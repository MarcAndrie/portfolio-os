import { Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

const statusIcons = [MapPin, Code2, GraduationCap, Sparkles];

export default function ProfileCard() {
  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)] gap-6 md:gap-10">
      <div className="flex min-w-0 flex-col justify-start gap-8">
        <div>
          <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            CURRENTLY
          </div>
          <p className="max-w-[620px] text-xl leading-8 text-zinc-200">
            {profile.intro}
          </p>
          <p className="mt-5 max-w-[580px] text-base leading-7 text-zinc-500">
            {profile.note}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {profile.strengths.map((strength, idx) => (
            <div
              key={strength}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="mb-4 font-mono text-[10px] text-zinc-600">
                0{idx + 1}
              </div>
              <div className="text-sm leading-5 text-zinc-300">{strength}</div>
            </div>
          ))}
        </div>
      </div>

      <aside className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <div>
          <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            STATUS
          </div>
          <div className="space-y-3">
            {profile.status.map((item, idx) => {
              const StatusIcon = statusIcons[idx];

              return (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#40513B]/15 text-[#40513B]">
                    <StatusIcon size={15} strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      {item.label}
                    </div>
                    <div
                      className={`mt-1 text-sm ${
                        item.label === "Status" ? "text-[#40513B]" : "text-zinc-300"
                      }`}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
          <div className="flex items-center justify-between">
            <span>Profile</span>
            <span className="text-zinc-300">{profile.role}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
