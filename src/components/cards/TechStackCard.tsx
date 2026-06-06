"use client";

import { useState, useEffect, useRef } from "react";
import { Braces, Code2, Database, Terminal } from "lucide-react";
import { coreStack, techStack } from "@/data/techStack";

const categoryIcons = [Code2, Braces, Database, Terminal];

interface CarouselProps {
  items: string[];
}

function TechStackCarousel({ items }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const itemHeight = 28;
  const visibleCount = 4;
  const maxIndex = items.length - visibleCount;

  const handleNext = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 2500);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered, maxIndex]);

  return (
    <div
      className="relative w-full overflow-hidden h-[112px] cursor-pointer select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => handleNext()}
    >
      {/* Sliding Track */}
      <div
        className="flex flex-col transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateY(-${currentIndex * itemHeight}px)`,
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isActive = idx >= currentIndex && idx < currentIndex + visibleCount;

          return (
            <div
              key={item}
              className={`flex h-[28px] items-center gap-3 text-sm leading-5 transition-colors duration-300 ${
                isActive ? "text-zinc-300" : "text-zinc-300/30"
              } hover:text-white`}
            >
              <span className="font-mono text-[#40513B] shrink-0">
                {isLast ? "\\--" : "|--"}
              </span>
              <span className="truncate">{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TechStackCard() {
  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px] gap-6 md:gap-8">
      <div className="grid min-h-0 grid-cols-1 sm:grid-cols-2 gap-4">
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

              <div className="min-h-0 flex-1 flex flex-col justify-center">
                {group.items.length > 5 ? (
                  <TechStackCarousel items={group.items} />
                ) : (
                  <div className="space-y-2 overflow-hidden">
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
                )}
              </div>
            </section>
          );
        })}
      </div>

      <aside className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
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
