import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Stagger = () => {
  const navigate = useNavigate();
  const [replayKey, setReplayKey] = useState(0);

  const items = [
    "Learn React",
    "Explore Motion",
    "Build Projects",
    "Create Magic",
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-lime-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        <header className="flex shrink-0 items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>
          <span className="text-xs text-[#9CA99E]">07 / STAGGER</span>
        </header>

        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-xs font-bold tracking-[0.25em] text-lime-400">
              ANIMATION SERIES / 07
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              One By
              <br />
              <span className="text-lime-400">One.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
              Stagger animation makes multiple elements appear one after another
              instead of appearing all at once.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["StaggerChildren", "DelayChildren", "Variants"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-bold tracking-widest text-lime-400">
                LIVE PREVIEW
              </p>
              <span className="h-2 w-2 rounded-full bg-lime-400" />
            </div>

            <motion.div
              key={replayKey}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {items.map((item, index) => (
                <motion.div
                  key={item}
                  variants={itemVariants}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0C100D] p-3.5 sm:p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-xs font-bold text-lime-400">
                    0{index + 1}
                  </span>

                  <span className="text-sm font-semibold">{item}</span>

                  <span className="ml-auto text-sm text-lime-400">✦</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-[11px] text-[#829087]">STAGGER DELAY</p>
              <p className="mt-1 text-sm font-bold text-white">0.50 Seconds</p>
            </div>
          </div>
        </main>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <button
            onClick={() => setReplayKey((prev) => prev + 1)}
            className="rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-black transition hover:bg-lime-300"
          >
            Replay Animation ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Stagger;
