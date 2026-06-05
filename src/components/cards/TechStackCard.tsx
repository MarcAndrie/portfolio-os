import { Braces, Code2, Database, Terminal } from "lucide-react";
import { coreStack, techStack } from "@/data/techStack";

const categoryIcons = [Code2, Braces, Database, Terminal];

export default function TechStackCard() {
  return (
    <div className="grid h-full min-h-0 grid-cols-[minmax(0,1fr)_280px] gap-8">
      <div className="grid min-h-0 grid-cols-2 gap-4">
        {techStack.map((group, groupIndex) => {
          const CategoryIcon = categoryIcons[groupIndex];

          return (
            <section
              key={group.category}
              className="flex min-h-0 flex-col rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#40513B] hover:bg-white/10"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="font-mono text-xs tracking-[0.3em] text-[#40513B]">
                  {group.category.toUpperCase()}
                </div>
                <CategoryIcon
                  className="text-[#40513B]"
                  size={18}
                  strokeWidth={1.5}
                />
              </div>

              <div className="min-h-0 space-y-2 overflow-hidden">
                {group.items.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm leading-5 text-zinc-300"
                  >
                    <span className="font-mono text-[#40513B]">
                      {idx === group.items.length - 1 ? "\\--" : "|--"}
                    </span>
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <aside className="flex min-h-0 flex-col justify-between border-l border-white/10 pl-8">
        <div>
          <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            CORE STACK
          </div>
          <div className="space-y-4">
            {coreStack.map((item, idx) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="mb-3 font-mono text-[10px] text-zinc-600">
                  0{idx + 1}
                </div>
                <div className="text-sm text-zinc-300">{item}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-4 font-mono text-xs text-zinc-500">
          <div className="flex items-center justify-between">
            <span>Categories</span>
            <span className="text-zinc-300">{techStack.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Mode</span>
            <span className="text-[#40513B]">Practical</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
