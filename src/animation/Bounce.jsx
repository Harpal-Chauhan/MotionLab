import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Bounce = () => {
  const navigate = useNavigate();
  const [replayKey, setReplayKey] = useState(0);

  const replay = () => setReplayKey((prev) => prev + 1);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-72 w-72 rounded-full bg-lime-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-lg font-bold tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>

          <span className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300">
            05 / BOUNCE
          </span>
        </header>

        {/* Main Section */}
        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          {/* Left Content */}
          <motion.div
            key={replayKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-lime-400">
              Animation Series
            </span>

            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Let It
              <br />
              <span className="text-lime-400">Bounce.</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[#9CA99E]">
              Add playful movement to your interface. Learn how bouncing
              elements create lively and engaging user experiences.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Spring", "Movement", "Repeat"].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#B5C2B7]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animation Preview */}
          <div className="relative min-w-0">
            <div className="absolute -inset-1 rounded-3xl bg-lime-400/10 blur-xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-lime-400" />
                </div>

                <span className="text-[10px] tracking-widest text-[#829087]">
                  LIVE PREVIEW
                </span>
              </div>

              <div className="flex min-h-[190px] items-center justify-center overflow-hidden py-5">
                <div className="flex flex-col items-center">
                  <motion.div
                    key={replayKey}
                    animate={{ y: [0, -55, 0] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-lime-300/30 bg-lime-300/10 text-3xl text-lime-300 shadow-lg shadow-lime-400/10"
                  >
                    ●
                  </motion.div>

                  <motion.div
                    key={`shadow-${replayKey}`}
                    animate={{ scaleX: [1, 0.6, 1], opacity: [0.7, 0.3, 0.7] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="mt-2 h-2 w-20 rounded-full bg-lime-400/30"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-[#829087]">
                <span>Motion for React</span>
                <span className="text-lime-400">Y: 0 → -55 → 0</span>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="flex shrink-0 flex-col-reverse justify-center gap-2 border-t border-white/10 pt-3 sm:flex-row">
          <button
            onClick={() => navigate("/")}
            className="rounded-lg border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-[#B5C2B7] transition hover:bg-white/10"
          >
            ← Back to Home
          </button>

          <button
            onClick={replay}
            className="rounded-lg bg-lime-400 px-6 py-2.5 text-xs font-bold text-[#101610] transition hover:-translate-y-1 hover:bg-lime-300"
          >
            Replay Animation ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Bounce;