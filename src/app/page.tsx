"use client";

import { useState } from "react";

import FlashCard from "@/components/FlashCard";
import TechStackCard from "@/components/cards/TechStackCard";

export default function Home() {
  const [currentCard, setCurrentCard] = useState(0);

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % 2);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + 2) % 2);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080a12] text-white">

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="absolute top-10 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.6em] text-zinc-600">
        MARC ANDRIE PABELLO
      </div>

      {currentCard === 0 && (
        <FlashCard
          section="01 / PROFILE"
          title={`MARC
      ANDRIE.`}
        >
          <div className="mt-6 grid grid-cols-[1.5fr_1fr] gap-16">

            {/* LEFT */}
            <div>
              <p className="text-lg leading-8 text-zinc-300">
                Computer Science graduate focused on building modern web
                applications using ASP.NET Core MVC, SQL Server, and
                TypeScript.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-500">
                Interested in software engineering, data analytics,
                and enterprise systems.
              </p>
            </div>

            {/* RIGHT */}
            <div>
              <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B]">
                STATUS
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="block text-zinc-500">
                    LOCATION
                  </span>
                  <span>Dasmariñas, Cavite</span>
                </div>

                <div>
                  <span className="block text-zinc-500">
                    FOCUS
                  </span>
                  <span>Software Engineering</span>
                </div>

                <div>
                  <span className="block text-zinc-500">
                    LEARNING
                  </span>
                  <span>SAP</span>
                </div>

                <div>
                  <span className="block text-zinc-500">
                    STATUS
                  </span>
                  <span className="text-[#40513B]">
                    Open To Work
                  </span>
                </div>
              </div>
            </div>

          </div>
        </FlashCard>
      )}

      {currentCard === 1 && (
        <FlashCard section="02 / TECH STACK" title={`TECH
      STACK.`}>
          <TechStackCard />
        </FlashCard>
      )}

      <button onClick={prevCard} aria-label="Previous card" className="absolute left-6 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition hover:border-[#40513B] hover:bg-white/10">
        ←
      </button>

      <button onClick={nextCard} aria-label="Next card" className="absolute right-6 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition hover:border-[#40513B] hover:bg-white/10">
        →
      </button>
    </main>
  );
}