"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import FlashCard from "@/components/FlashCard";
import ProfileCard from "@/components/cards/ProfileCard";
import TechStackCard from "@/components/cards/TechStackCard";
import ProjectsCard from "@/components/cards/ProjectsCard";
import ProjectDetailCard from "@/components/cards/ProjectDetailCard";
import CertificationsCard from "@/components/cards/CertificationsCard";
import ResumeCard from "@/components/cards/ResumeCard";
import GithubCard from "@/components/cards/GithubCard";
import ContactCard from "@/components/cards/ContactCard";
import type { Project } from "@/data/projects";

const totalCards = 7;

const swipeVariants = {
  enter: (direction: "next" | "prev") => {
    if (direction === "next") {
      return {
        scale: 0.96,
        y: 18,
        opacity: 0.45,
        rotate: 0,
        x: 0,
      };
    } else {
      return {
        x: -900,
        rotate: -20,
        opacity: 1,
        y: 30,
        scale: 1,
      };
    }
  },
  center: {
    scale: 1,
    y: 0,
    x: 0,
    rotate: 0,
    opacity: 1,
  },
  exit: (direction: "next" | "prev") => {
    if (direction === "next") {
      return {
        x: 900,
        rotate: 20,
        opacity: 0,
        y: 30,
        scale: 0.95,
      };
    } else {
      return {
        scale: 0.96,
        y: 18,
        opacity: 1,
        rotate: 0,
        x: 0,
      };
    }
  },
};

export default function Home() {
  const [currentCard, setCurrentCard] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isProjectDetailOpen = currentCard === 2 && selectedProject !== null;

  const nextCard = () => {
    if (isProjectDetailOpen) {
      return;
    }
    setDirection("next");
    setCurrentCard((prev) => (prev + 1) % totalCards);
  };

  const prevCard = () => {
    if (isProjectDetailOpen) {
      return;
    }
    setDirection("prev");
    setCurrentCard((prev) => (prev - 1 + totalCards) % totalCards);
  };

  const closeProjectDetail = () => {
    if (isProjectDetailOpen) {
      setSelectedProject(null);
    }
  };

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (isProjectDetailOpen) return;

    // Left half click goes prev, right half click goes next
    const halfWidth = window.innerWidth / 2;
    if (e.clientX < halfWidth) {
      prevCard();
    } else {
      nextCard();
    }
  };

  useEffect(() => {
    let lastScroll = 0;
    const handleWheel = (e: WheelEvent) => {
      if (isProjectDetailOpen) return;

      const now = Date.now();
      if (now - lastScroll < 850) return; // 850ms cooldown to block rapid multi-scrolling

      // scroll down -> go next card
      // scroll up -> go prev card
      if (e.deltaY > 0) {
        nextCard();
        lastScroll = now;
      } else if (e.deltaY < 0) {
        prevCard();
        lastScroll = now;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [isProjectDetailOpen]);

  const navButtonClasses = `absolute top-1/2 z-20 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border shadow-[0_22px_60px_rgba(0,0,0,0.45)] backdrop-blur-md transition duration-300 ${isProjectDetailOpen
    ? "pointer-events-none border-white/5 bg-white/[0.03] text-white/15"
    : "border-white/10 bg-white/5 text-zinc-300 hover:-translate-y-[52%] hover:border-[#40513B] hover:bg-white/10 hover:text-white"
    }`;

  return (
    <main
      onPointerDown={(e) => {
        if (isProjectDetailOpen) {
          closeProjectDetail();
        } else {
          handleBackgroundClick(e);
        }
      }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080a12] text-white"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="absolute left-1/2 top-10 -translate-x-1/2 font-mono text-[10px] tracking-[0.6em] text-zinc-600">
        MARC ANDRIE PABELLO
      </div>

      <div
        className="relative z-10 w-[1100px] h-[700px]"
        style={{ perspective: 1500 }}
        onPointerDown={(event) => event.stopPropagation()}
      >
        {/* Background Stack Cards (Visual Deck Illusion) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Card 2 (behind) */}
          <div
            className="absolute inset-0 rounded-3xl border border-white/5 bg-zinc-950/85 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out"
            style={{
              transform: `scale(0.96) translateY(18px)`,
              opacity: isProjectDetailOpen ? 0 : 0.45,
              zIndex: 1,
            }}
          />
          {/* Card 3 (further behind) */}
          <div
            className="absolute inset-0 rounded-3xl border border-white/5 bg-zinc-950/85 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out"
            style={{
              transform: `scale(0.92) translateY(36px)`,
              opacity: isProjectDetailOpen ? 0 : 0.20,
              zIndex: 0,
            }}
          />
        </div>

        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={currentCard}
            custom={direction}
            variants={swipeVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-10"
            style={{ transformStyle: "preserve-3d" }}
          >
            {currentCard === 0 && (
              <FlashCard
                section="01 / PROFILE"
                title="MARC ANDRIE."
              >
                <ProfileCard />
              </FlashCard>
            )}

            {currentCard === 1 && (
              <FlashCard
                section="02 / TECH STACK"
                title="TECH STACK."
              >
                <TechStackCard />
              </FlashCard>
            )}

            {currentCard === 2 && !selectedProject && (
              <FlashCard
                section="03 / PROJECTS"
                title="PROJECT SHOWCASE."
              >
                <ProjectsCard onProjectClick={setSelectedProject} />
              </FlashCard>
            )}

            {currentCard === 2 && selectedProject && (
              <FlashCard
                section="03 / PROJECTS"
                title="PROJECT DETAIL."
              >
                <ProjectDetailCard
                  project={selectedProject}
                  onBack={() => setSelectedProject(null)}
                />
              </FlashCard>
            )}

            {currentCard === 3 && (
              <FlashCard
                section="04 / CERTIFICATIONS"
                title="CERTIFICATIONS."
              >
                <CertificationsCard />
              </FlashCard>
            )}

            {currentCard === 4 && (
              <FlashCard
                section="05 / RESUME"
                title="RESUME CV."
              >
                <ResumeCard />
              </FlashCard>
            )}

            {currentCard === 5 && (
              <FlashCard
                section="06 / GITHUB"
                title="GITHUB ACTIVITY."
              >
                <GithubCard />
              </FlashCard>
            )}

            {currentCard === 6 && (
              <FlashCard
                section="07 / CONTACT"
                title="CONTACT."
              >
                <ContactCard />
              </FlashCard>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 font-mono text-sm leading-7 text-white/[0.08] select-none">
        <div>portfolio/</div>
        <div
          className={`transition-colors duration-500 ${currentCard === 0 ? "text-zinc-500" : ""
            }`}
        >
          |-- profile.tsx
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 1 ? "text-zinc-500" : ""
            }`}
        >
          |-- skills.tsx
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 2 ? "text-zinc-500" : ""
            }`}
        >
          |-- projects.tsx
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 3 ? "text-zinc-500" : ""
            }`}
        >
          |-- certifications.tsx
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 4 ? "text-zinc-500" : ""
            }`}
        >
          |-- resume.pdf
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 5 ? "text-zinc-500" : ""
            }`}
        >
          |-- github.tsx
        </div>
        <div
          className={`transition-colors duration-500 ${currentCard === 6 ? "text-zinc-500" : ""
            }`}
        >
          \-- contact.tsx
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          prevCard();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        aria-disabled={isProjectDetailOpen}
        tabIndex={isProjectDetailOpen ? -1 : 0}
        aria-label={
          isProjectDetailOpen
            ? "Previous card disabled while project detail is open"
            : "Previous card"
        }
        className={`${navButtonClasses} left-6`}
      >
        <ChevronLeft size={28} strokeWidth={1.4} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          nextCard();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        aria-disabled={isProjectDetailOpen}
        tabIndex={isProjectDetailOpen ? -1 : 0}
        aria-label={
          isProjectDetailOpen
            ? "Next card disabled while project detail is open"
            : "Next card"
        }
        className={`${navButtonClasses} right-6`}
      >
        <ChevronRight size={28} strokeWidth={1.4} />
      </button>
    </main>
  );
}
