"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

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
        opacity: 0,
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
        opacity: 0,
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const backgroundGlow = useMotionTemplate`radial-gradient(350px circle at ${glowX}px ${glowY}px, rgba(64, 81, 59, 0.15), transparent 80%)`;

  const backgroundElements = [
    { id: 1, char: "0", size: 11, left: "12%", top: "18%", duration: 25, delay: 0 },
    { id: 2, char: "1", size: 13, left: "78%", top: "14%", duration: 32, delay: 2 },
    { id: 3, char: "</>", size: 10, left: "15%", top: "72%", duration: 28, delay: 1 },
    { id: 4, char: "{ }", size: 11, left: "85%", top: "82%", duration: 38, delay: 3 },
    { id: 5, char: "01", size: 9, left: "52%", top: "88%", duration: 24, delay: 4 },
    { id: 6, char: "&&", size: 12, left: "92%", top: "42%", duration: 34, delay: 0.5 },
    { id: 7, char: "10", size: 10, left: "6%", top: "48%", duration: 29, delay: 1.5 },
    { id: 8, char: ";", size: 13, left: "32%", top: "8%", duration: 22, delay: 2.5 },
    { id: 9, char: "[]", size: 11, left: "70%", top: "5%", duration: 30, delay: 1 },
    { id: 10, char: "++", size: 10, left: "25%", top: "90%", duration: 27, delay: 3.5 },
  ];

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

  const navButtonClasses = `absolute top-1/2 z-20 hidden md:flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border shadow-[0_22px_60px_rgba(0,0,0,0.45)] backdrop-blur-md transition duration-300 ${isProjectDetailOpen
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
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080a12] text-white py-8 md:py-0"
    >
      {/* Dynamic Cursor Glow Spotlight */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-100"
        style={{ background: backgroundGlow }}
      />

      {/* Floating Tech Elements */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden font-mono select-none">
        {backgroundElements.map((p) => (
          <motion.div
            key={p.id}
            className="absolute text-[#40513B]/20 font-semibold"
            style={{
              fontSize: p.size,
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, 20, 0],
              opacity: [0.08, 0.22, 0.08],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          >
            {p.char}
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="absolute left-1/2 top-10 -translate-x-1/2 font-mono text-[10px] tracking-[0.6em] text-zinc-600">
        MARC ANDRIE PABELLO
      </div>

      <div
        className="relative z-10 w-full max-w-[1100px] h-[85vh] md:h-[700px]"
        style={{ perspective: 1500 }}
        onPointerDown={(event) => event.stopPropagation()}
      >
        {/* Background Stack Cards (Visual Deck Illusion) */}
        <div className="absolute inset-y-0 left-4 right-4 md:left-0 md:right-0 pointer-events-none">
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
            className="absolute inset-y-0 left-4 right-4 md:left-0 md:right-0 z-10"
            style={{ transformStyle: "preserve-3d" }}
            onPanEnd={(event, info) => {
              if (info.offset.x < -50) {
                nextCard();
              } else if (info.offset.x > 50) {
                prevCard();
              }
            }}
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

      {/* Mobile Bottom Controls */}
      <div className="flex md:hidden mt-6 items-center gap-6 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            prevCard();
          }}
          disabled={isProjectDetailOpen}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 disabled:opacity-30"
          aria-label="Previous card"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="font-mono text-xs tracking-widest text-zinc-500">
          0{currentCard + 1} / 0{totalCards}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextCard();
          }}
          disabled={isProjectDetailOpen}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 disabled:opacity-30"
          aria-label="Next card"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden md:block font-mono text-sm leading-7 text-white/[0.08] select-none">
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
